import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { simulationClock } from "../../simulation/clock/simulationClock";
import {
  useFocusRequestVersion,
  useOverviewResetVersion,
  useSelectedBodyId,
} from "../../store/selectionStore";
import {
  getBodyFocusWorldPosition,
  getCameraControlTuning,
  getFocusDistance,
  getOverviewCameraPosition,
  OVERVIEW_TARGET,
} from "./cameraFocus";

const DAMP_SPEED = 5.5;

function detectTouchNavigation(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  const coarsePointer = window.matchMedia?.("(pointer: coarse)").matches ?? false;
  const hasTouchPoints =
    typeof navigator !== "undefined" && navigator.maxTouchPoints > 0;
  return coarsePointer || hasTouchPoints || window.innerWidth <= 640;
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Configures Three.js OrbitControls with smooth camera focus, moving-body
 * tracking, overview reset, and immediate user-input priority.
 */
export function CameraControls() {
  const { camera, gl } = useThree();
  const selectedBodyId = useSelectedBodyId();
  const overviewResetVersion = useOverviewResetVersion();
  const focusRequestVersion = useFocusRequestVersion();

  const isTransitioningRef = useRef(false);
  const transitionModeRef = useRef<"focus" | "overview" | null>(null);
  const lastTrackedPosRef = useRef<THREE.Vector3 | null>(null);
  const prevResetVersionRef = useRef(overviewResetVersion);

  const tmpTarget = useMemo(() => new THREE.Vector3(), []);
  const tmpDesiredCam = useMemo(() => new THREE.Vector3(), []);
  const tmpOffset = useMemo(() => new THREE.Vector3(), []);
  const tmpDelta = useMemo(() => new THREE.Vector3(), []);

  const controls = useMemo(() => {
    const instance = new OrbitControls(camera, gl.domElement);
    const tuning = getCameraControlTuning(detectTouchNavigation());
    instance.enableDamping = true;
    instance.dampingFactor = tuning.dampingFactor;
    instance.enablePan = tuning.enablePan;
    instance.screenSpacePanning = true;
    instance.rotateSpeed = tuning.rotateSpeed;
    instance.zoomSpeed = tuning.zoomSpeed;
    instance.panSpeed = tuning.panSpeed;
    instance.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    instance.minDistance = 0.6;
    instance.maxDistance = 180;
    instance.target.set(...OVERVIEW_TARGET);
    return instance;
  }, [camera, gl.domElement]);

  useEffect(() => {
    const applyResponsiveTuning = () => {
      const tuning = getCameraControlTuning(detectTouchNavigation());
      controls.dampingFactor = tuning.dampingFactor;
      controls.rotateSpeed = tuning.rotateSpeed;
      controls.zoomSpeed = tuning.zoomSpeed;
      controls.panSpeed = tuning.panSpeed;
      controls.enablePan = tuning.enablePan;
    };
    window.addEventListener("resize", applyResponsiveTuning);
    return () => {
      window.removeEventListener("resize", applyResponsiveTuning);
    };
  }, [controls]);

  useEffect(() => {
    const handleStart = () => {
      // Immediately yield control to user drag, pinch, or wheel input.
      isTransitioningRef.current = false;
    };
    controls.addEventListener("start", handleStart);
    return () => {
      controls.removeEventListener("start", handleStart);
      controls.dispose();
    };
  }, [controls]);

  useEffect(() => {
    if (selectedBodyId) {
      transitionModeRef.current = "focus";
      isTransitioningRef.current = true;
      lastTrackedPosRef.current = null;
      return;
    }

    if (prevResetVersionRef.current !== overviewResetVersion) {
      prevResetVersionRef.current = overviewResetVersion;
      transitionModeRef.current = "overview";
      isTransitioningRef.current = true;
      lastTrackedPosRef.current = null;
    } else {
      transitionModeRef.current = null;
      isTransitioningRef.current = false;
      lastTrackedPosRef.current = null;
    }
  }, [selectedBodyId, overviewResetVersion, focusRequestVersion]);

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.1);
    const alpha = prefersReducedMotion()
      ? 1
      : 1 - Math.exp(-DAMP_SPEED * clampedDelta);

    if (selectedBodyId) {
      const worldPos = getBodyFocusWorldPosition(
        selectedBodyId,
        simulationClock.getSimulationDays()
      );
      if (worldPos) {
        tmpTarget.set(worldPos[0], worldPos[1], worldPos[2]);

        if (isTransitioningRef.current && transitionModeRef.current === "focus") {
          const desiredDistance = getFocusDistance(selectedBodyId);
          tmpOffset.copy(camera.position).sub(controls.target);
          if (tmpOffset.lengthSq() < 1e-6) {
            tmpOffset.set(0, desiredDistance * 0.4, desiredDistance);
          } else {
            tmpOffset.normalize().multiplyScalar(desiredDistance);
          }
          tmpDesiredCam.copy(tmpTarget).add(tmpOffset);

          controls.target.lerp(tmpTarget, alpha);
          camera.position.lerp(tmpDesiredCam, alpha);

          if (
            controls.target.distanceTo(tmpTarget) < 0.02 &&
            camera.position.distanceTo(tmpDesiredCam) < 0.05
          ) {
            controls.target.copy(tmpTarget);
            isTransitioningRef.current = false;
          }
        } else if (lastTrackedPosRef.current) {
          // Follow moving body while preserving user's orbit angle & zoom.
          tmpDelta.copy(tmpTarget).sub(lastTrackedPosRef.current);
          controls.target.add(tmpDelta);
          camera.position.add(tmpDelta);
        } else {
          controls.target.copy(tmpTarget);
        }

        if (!lastTrackedPosRef.current) {
          lastTrackedPosRef.current = new THREE.Vector3();
        }
        lastTrackedPosRef.current.copy(tmpTarget);
      }
    } else if (
      isTransitioningRef.current &&
      transitionModeRef.current === "overview"
    ) {
      const overviewPos = getOverviewCameraPosition();
      tmpTarget.set(...OVERVIEW_TARGET);
      tmpDesiredCam.set(...overviewPos);

      controls.target.lerp(tmpTarget, alpha);
      camera.position.lerp(tmpDesiredCam, alpha);

      if (
        controls.target.distanceTo(tmpTarget) < 0.05 &&
        camera.position.distanceTo(tmpDesiredCam) < 0.1
      ) {
        controls.target.copy(tmpTarget);
        camera.position.copy(tmpDesiredCam);
        isTransitioningRef.current = false;
        transitionModeRef.current = null;
      }
    }

    controls.update();
  });

  return null;
}
