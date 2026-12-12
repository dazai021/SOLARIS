export interface PanelPosition {
  x: number;
  y: number;
}

export interface PanelDimensions {
  width: number;
  height: number;
}

/**
 * Clamps a floating control panel's top-left (x, y) coordinates so the entire
 * panel remains inside the container viewport with `edgePadding` px margin.
 */
export function clampPanelPosition(
  position: PanelPosition,
  panelSize: PanelDimensions,
  viewportSize: PanelDimensions,
  edgePadding = 8
): PanelPosition {
  const maxX = Math.max(edgePadding, viewportSize.width - panelSize.width - edgePadding);
  const maxY = Math.max(edgePadding, viewportSize.height - panelSize.height - edgePadding);

  return {
    x: Math.round(Math.min(maxX, Math.max(edgePadding, position.x))),
    y: Math.round(Math.min(maxY, Math.max(edgePadding, position.y))),
  };
}
