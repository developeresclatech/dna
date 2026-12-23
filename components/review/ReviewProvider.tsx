"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { DESIGNS, designFromPath, type DesignId, type DevicePreview } from "@/lib/designs";

/**
 * Client-review state shared by the comparison control and the design stage.
 * Lives in app/(review)/layout.tsx so it survives client-side navigation between
 * /design-01 and /design-02 (no browser reload).
 */
interface ReviewState {
  activeDesign: DesignId | null;
  device: DevicePreview;
  isFullscreen: boolean;
  isMinimized: boolean;
  isTransitioning: boolean;
  /** True when this document is rendered inside the mobile-preview iframe. */
  isEmbedded: boolean;
  switchDesign: (id: DesignId) => void;
  setDevice: (device: DevicePreview) => void;
  toggleFullscreen: () => void;
  setMinimized: (value: boolean) => void;
  /** Registered by the mobile-preview iframe so scroll can be read/restored inside it. */
  registerPreviewFrame: (frame: HTMLIFrameElement | null) => void;
  consumePendingScrollRatio: () => number | null;
}

const ReviewContext = createContext<ReviewState | null>(null);

const STORAGE_KEY = "dna-review:prefs";
const VEIL_MS = 180;

function readScrollRatio(win: Window | null | undefined): number {
  if (!win) return 0;
  const doc = win.document.documentElement;
  const max = doc.scrollHeight - win.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, win.scrollY / max)) : 0;
}

export function ReviewProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const activeDesign = designFromPath(pathname);

  const [device, setDeviceState] = useState<DevicePreview>("desktop");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMinimized, setMinimized] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isEmbedded, setIsEmbedded] = useState(false);

  const pendingScrollRatio = useRef<number | null>(null);
  const previewFrame = useRef<HTMLIFrameElement | null>(null);

  // Detect iframe embedding (?embed=1 or inside iframe) + restore persisted preferences.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsEmbedded(window.self !== window.top || params.get("embed") === "1");
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
      if (saved.device === "mobile" || saved.device === "desktop") setDeviceState(saved.device);
      if (typeof saved.minimized === "boolean") setMinimized(saved.minimized);
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ device, minimized: isMinimized }));
  }, [device, isMinimized]);

  // Keep fullscreen state in sync with the browser (Esc exits fullscreen natively).
  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const switchDesign = useCallback(
    (id: DesignId) => {
      if (id === activeDesign || isTransitioning) return;
      const scrollSource =
        device === "mobile" ? previewFrame.current?.contentWindow : window;
      pendingScrollRatio.current = readScrollRatio(scrollSource);
      setIsTransitioning(true);
      // Veil fades in, then the route swaps client-side (no reload), then the stage
      // restores the scroll ratio and lifts the veil.
      window.setTimeout(() => {
        router.push(DESIGNS[id].route, { scroll: false });
      }, VEIL_MS);
    },
    [activeDesign, device, isTransitioning, router],
  );

  // Route changed → stage restores scroll; end the transition shortly after.
  useEffect(() => {
    if (!isTransitioning) return;
    const t = window.setTimeout(() => setIsTransitioning(false), VEIL_MS + 60);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const setDevice = useCallback((next: DevicePreview) => {
    const source = next === "mobile" ? window : previewFrame.current?.contentWindow;
    pendingScrollRatio.current = readScrollRatio(source);
    setDeviceState(next);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void document.documentElement.requestFullscreen?.().then(() => setMinimized(true));
    }
  }, []);

  const registerPreviewFrame = useCallback((frame: HTMLIFrameElement | null) => {
    previewFrame.current = frame;
  }, []);

  const consumePendingScrollRatio = useCallback(() => {
    const value = pendingScrollRatio.current;
    pendingScrollRatio.current = null;
    return value;
  }, []);

  const value = useMemo<ReviewState>(
    () => ({
      activeDesign,
      device,
      isFullscreen,
      isMinimized,
      isTransitioning,
      isEmbedded,
      switchDesign,
      setDevice,
      toggleFullscreen,
      setMinimized,
      registerPreviewFrame,
      consumePendingScrollRatio,
    }),
    [
      activeDesign,
      device,
      isFullscreen,
      isMinimized,
      isTransitioning,
      isEmbedded,
      switchDesign,
      setDevice,
      toggleFullscreen,
      registerPreviewFrame,
      consumePendingScrollRatio,
    ],
  );

  return <ReviewContext.Provider value={value}>{children}</ReviewContext.Provider>;
}

export function useReview(): ReviewState {
  const ctx = useContext(ReviewContext);
  if (!ctx) throw new Error("useReview must be used inside <ReviewProvider>");
  return ctx;
}

export { readScrollRatio };
