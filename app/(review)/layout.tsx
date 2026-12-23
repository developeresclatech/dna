"use client";

import { MotionConfig } from "framer-motion";
import { ReviewProvider } from "@/components/review/ReviewProvider";
import { DesignStage } from "@/components/review/DesignStage";
import { ComparisonControl } from "@/components/review/ComparisonControl";
import { StoreProvider } from "@/components/shared/StoreProvider";
import { StoreOverlays } from "@/components/shared/StoreOverlays";
import { SmoothScrollProvider } from "@/components/shared/SmoothScrollProvider";

/**
 * Shared layout for /design-01 and /design-02.
 * Keeps comparison controls, cart, and wishlist state alive across client-side switches.
 */
export default function ReviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ReviewProvider>
        <StoreProvider>
          <SmoothScrollProvider>
            <DesignStage>{children}</DesignStage>
            <StoreOverlays />
            <ComparisonControl />
          </SmoothScrollProvider>
        </StoreProvider>
      </ReviewProvider>
    </MotionConfig>
  );
}
