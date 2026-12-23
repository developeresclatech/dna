"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { EditorialClip, Reveal, ScrollParallax } from "@/components/shared/Reveal";
import styles from "./Design01CampaignBanner.module.css";

interface Props {
  id: string;
  eyebrow: string;
  eyebrowWeight?: "regular" | "black";
  title: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  alt: string;
  videoSrc?: string;
  variant: "not-your-average" | "originals-in-motion";
}

export function Design01CampaignBanner({
  id,
  eyebrow,
  eyebrowWeight = "regular",
  title,
  ctaLabel,
  ctaHref,
  image,
  alt,
  videoSrc,
  variant,
}: Props) {
  const isMotion = variant === "originals-in-motion";
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [inView, setInView] = useState(false);
  const [saveData, setSaveData] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);
  const [paused, setPaused] = useState(Boolean(reduced));
  const [muted, setMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (!isMotion) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) {
      setSaveData(true);
      setPaused(true);
    }
  }, [isMotion]);

  useEffect(() => {
    if (reduced) setPaused(true);
  }, [reduced]);

  useEffect(() => {
    if (!isMotion || !sectionRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: "320px" },
    );
    obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, [isMotion]);

  const shouldMountVideo = Boolean(
    isMotion && videoSrc && inView && (!reduced || manualPlay) && (!saveData || manualPlay),
  );

  useEffect(() => {
    const v = videoRef.current;
    if (!shouldMountVideo || !v) return;
    v.muted = muted;
    if (!paused) {
      void v.play().catch(() => {});
    }
  }, [shouldMountVideo, paused, muted]);

  const togglePlay = () => {
    const nextPaused = !paused;
    setPaused(nextPaused);
    if (!nextPaused) setManualPlay(true);
    const v = videoRef.current;
    if (!v) return;
    if (nextPaused) v.pause();
    else void v.play().catch(() => {});
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={styles.section}
      data-variant={variant}
      data-paused={paused}
      data-header-theme={isMotion ? "transparent" : "dark"}
    >
      <EditorialClip className={styles.mediaClip}>
        <ScrollParallax offset={20} className={styles.mediaWrap}>
          <div className={styles.mediaWrap} aria-hidden="true">
            <Image
              src={image}
              alt={alt}
              fill
              sizes="100vw"
              className={isMotion ? styles.imageMotion : styles.imageDefault}
            />
            {shouldMountVideo && (
              <video
                ref={videoRef}
                className={styles.videoEl}
                data-ready={videoReady}
                src={videoSrc}
                poster={image}
                autoPlay={!paused}
                muted={muted}
                loop
                playsInline
                preload="metadata"
                onCanPlay={() => setVideoReady(true)}
                onPlaying={() => setVideoReady(true)}
              />
            )}
          </div>
        </ScrollParallax>
      </EditorialClip>

      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.content}>
        <Reveal variant="editorial" delay={0}>
          <p className={eyebrowWeight === "black" ? styles.eyebrowBlack : styles.eyebrowRegular}>
            {eyebrow}
          </p>
        </Reveal>
        <Reveal variant="editorial" delay={0.09}>
          <h2 className={styles.heading}>{title}</h2>
        </Reveal>
        <Reveal variant="editorial" delay={0.18}>
          <a
            href={ctaHref}
            target={ctaHref.startsWith("http") ? "_blank" : undefined}
            rel={ctaHref.startsWith("http") ? "noreferrer" : undefined}
            className={styles.cta}
          >
            <span>{ctaLabel}</span>
            {isMotion && (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                className={styles.ctaArrow}
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            )}
          </a>
        </Reveal>
      </div>

      {isMotion && (
        <div className={styles.videoControls} role="group" aria-label="Campaign video controls">
          <button
            type="button"
            className={styles.controlBtn}
            onClick={togglePlay}
            aria-label={paused ? "Play campaign video" : "Pause campaign video"}
            aria-pressed={!paused}
          >
            {paused ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={toggleMute}
            aria-label={muted ? "Unmute campaign video" : "Mute campaign video"}
            aria-pressed={!muted}
          >
            {muted ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M22 9l-6 6M16 9l6 6" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" />
              </svg>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
