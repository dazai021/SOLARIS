import { clampPanelPosition } from "./panelDragUtils.ts";

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

// 1. Clamps negative coordinates to edgePadding
const topLeft = clampPanelPosition(
  { x: -50, y: -20 },
  { width: 320, height: 120 },
  { width: 1280, height: 800 },
  8
);
assert(topLeft.x === 8 && topLeft.y === 8, "Should clamp negative coords to padding");

// 2. Clamps coordinates exceeding viewport bounds
const bottomRight = clampPanelPosition(
  { x: 1200, y: 760 },
  { width: 320, height: 120 },
  { width: 1280, height: 800 },
  8
);
assert(
  bottomRight.x === 952 && bottomRight.y === 672,
  `Expected (952, 672), got (${bottomRight.x}, ${bottomRight.y})`
);

// 3. Re-clamps cleanly after viewport shrink (e.g., resize or orientation change)
const resized = clampPanelPosition(
  { x: 952, y: 672 },
  { width: 320, height: 120 },
  { width: 390, height: 600 },
  8
);
assert(
  resized.x === 62 && resized.y === 472,
  `Expected (62, 472) after mobile resize, got (${resized.x}, ${resized.y})`
);

// 4. Handles panel wider than viewport without NaN or negative coordinates
const oversized = clampPanelPosition(
  { x: 100, y: 50 },
  { width: 500, height: 200 },
  { width: 390, height: 600 },
  8
);
assert(oversized.x === 8 && oversized.y === 50, "Oversized panel width clamps to edgePadding");

console.log("Verified clampPanelPosition boundary and resize behavior.");
