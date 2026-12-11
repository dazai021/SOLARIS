import { useEffect, useState } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";

const sharedLoader = new THREE.TextureLoader();
const textureCache = new Map<string, Promise<THREE.Texture>>();

function loadCachedTexture(
  url: string,
  srgb: boolean,
  anisotropy: number
): Promise<THREE.Texture> {
  const key = `${url}|${srgb ? "srgb" : "linear"}`;
  let pending = textureCache.get(key);
  if (!pending) {
    pending = new Promise<THREE.Texture>((resolve, reject) => {
      sharedLoader.load(
        url,
        (tex) => {
          tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          tex.wrapS = THREE.RepeatWrapping;
          tex.generateMipmaps = true;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.anisotropy = anisotropy;
          tex.needsUpdate = true;
          resolve(tex);
        },
        undefined,
        reject
      );
    });
    textureCache.set(key, pending);
  }
  return pending;
}

/**
 * Lazily loads a high-resolution texture while immediately returning the
 * procedural fallback texture so rendering never blocks.
 */
export function useAsyncTexture(
  url: string | null,
  fallback: THREE.Texture,
  options?: { srgb?: boolean; clampU?: boolean }
): THREE.Texture {
  const { gl } = useThree();
  const [loaded, setLoaded] = useState<{
    url: string;
    texture: THREE.Texture;
  } | null>(null);
  const srgb = options?.srgb ?? true;
  const clampU = options?.clampU ?? false;

  useEffect(() => {
    if (!url) {
      return;
    }

    let cancelled = false;
    const isCompact = typeof window !== "undefined" && window.innerWidth <= 640;
    const maxAniso = gl.capabilities.getMaxAnisotropy();
    const anisotropy = Math.min(isCompact ? 2 : 8, Math.max(1, maxAniso));

    loadCachedTexture(url, srgb, anisotropy)
      .then((tex) => {
        if (!cancelled) {
          if (clampU) {
            tex.wrapS = THREE.ClampToEdgeWrapping;
          }
          setLoaded({ url, texture: tex });
        }
      })
      .catch(() => {
        // Keep procedural fallback on load failure
      });

    return () => {
      cancelled = true;
    };
  }, [url, srgb, clampU, gl]);

  return url && loaded?.url === url ? loaded.texture : fallback;
}
