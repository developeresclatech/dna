"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MOTION_DURATIONS, MOTION_EASE } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "commerce" | "editorial";
}

function useRevealInView(ref: React.RefObject<HTMLElement | null>, disabled: boolean) {
  const [hidden, setHidden] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (disabled || !el) {
      setHidden(false);
      setRevealed(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    // Elements already in or above the viewport stay immediately visible
    if (rect.top <= window.innerHeight * 0.94) {
      setHidden(false);
      setRevealed(true);
      return;
    }

    setHidden(true);

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: "120px 0px" },
    );
    obs.observe(el);

    const onScroll = () => {
      const r = el.getBoundingClientRect();
      if (r.top <= window.innerHeight * 0.96 && r.bottom >= 0) {
        setRevealed(true);
        obs.disconnect();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref, disabled]);

  return { hidden, revealed };
}

/**
 * Viewport reveal that never hides SSR/above-the-fold content before JS loads,
 * triggers smoothly ahead of scroll arrival, and respects prefers-reduced-motion.
 */
export function Reveal({ children, className, delay = 0, variant = "commerce" }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const { hidden, revealed } = useRevealInView(ref, prefersReduced);

  if (!hidden || prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={variant === "editorial" ? { opacity: 0, y: 22 } : { opacity: 0, y: 16 }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: variant === "editorial" ? 22 : 16 }}
      transition={{
        duration: variant === "editorial" ? 0.62 : MOTION_DURATIONS.editorial,
        delay: revealed ? delay : 0,
        ease: MOTION_EASE.standard,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Controlled vertical clip-path mask for large editorial imagery
 * (Hero, Campaign banners, Originals in Motion, Shop the Look, Categories, Visual Journal).
 * Observes the unclipped outer container so Chromium IntersectionObserver never stalls on inset(0 0 100% 0).
 */
export function EditorialClip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const { hidden, revealed } = useRevealInView(ref, prefersReduced);

  if (!hidden || prefersReduced) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ position: "relative", width: "100%", height: "100%" }}
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: revealed ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)" }}
        transition={{ duration: 0.78, ease: MOTION_EASE.standard }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Restrained GPU-composited scroll parallax for large editorial imagery inside overflow-hidden containers.
 * Keeps 1.06 scale headroom so vertical travel never exposes seams, and disables cleanly for reduced motion.
 */
export function ScrollParallax({
  children,
  className,
  offset = 22,
  mode = "section",
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
  mode?: "hero" | "section";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll(
    mode === "hero"
      ? { target: ref, offset: ["start start", "end start"] }
      : { target: ref, offset: ["start end", "end start"] },
  );

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    mode === "hero" ? [0, offset] : [-offset, offset],
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    mode === "hero" ? [1.01, 1.05] : [1.08, 1.05],
  );

  if (prefersReduced) {
    return <div ref={ref} className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}
    >
      <motion.div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          y,
          scale,
          willChange: "transform",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
