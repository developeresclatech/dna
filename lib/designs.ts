/**
 * Single source of truth for the two Figma directions under review.
 * Figma file: Denim & Archives (kuXWTMqkRjY6RtOqATlHVh) — read-only, never edited.
 */
export type DesignId = "design-01" | "design-02";
export type DevicePreview = "desktop" | "mobile";

export interface DesignEntry {
  id: DesignId;
  label: string;
  shortLabel: string;
  route: `/${DesignId}`;
  figmaNodeId: string;
  figmaUrl: string;
  /** Desktop artboard size in Figma (px). No mobile frames exist in Figma yet. */
  artboard: { width: number; height: number };
}

const FILE = "https://www.figma.com/design/kuXWTMqkRjY6RtOqATlHVh/Denim---Archives";

export const DESIGNS: Record<DesignId, DesignEntry> = {
  "design-01": {
    id: "design-01",
    label: "Design 01 — The Originals",
    shortLabel: "Design 01",
    route: "/design-01",
    figmaNodeId: "96:1438",
    figmaUrl: `${FILE}?node-id=96-1438`,
    artboard: { width: 1920, height: 9273 },
  },
  "design-02": {
    id: "design-02",
    label: "Design 02 — Latest Collection",
    shortLabel: "Design 02",
    route: "/design-02",
    figmaNodeId: "2:382",
    figmaUrl: `${FILE}?node-id=2-382`,
    artboard: { width: 1920, height: 10834 },
  },
};

export const DESIGN_ORDER: DesignId[] = ["design-01", "design-02"];

export function designFromPath(pathname: string | null): DesignId | null {
  if (!pathname) return null;
  return DESIGN_ORDER.find((id) => pathname.startsWith(`/${id}`)) ?? null;
}
