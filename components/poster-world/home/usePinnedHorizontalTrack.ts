"use client";

import { useEffect, useRef, useState } from "react";

const DESKTOP_QUERY = "(min-width: 1024px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const HEADER_OFFSET = 72;
const MIN_SHELL_HEIGHT = 620;
const SHELL_VERTICAL_GAP = 32;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function usePinnedHorizontalTrack() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [isDesktop, setIsDesktop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lockStart, setLockStart] = useState(112);
  const [shellHeight, setShellHeight] = useState(640);
  const [maxTravel, setMaxTravel] = useState(0);
  const [sectionHeight, setSectionHeight] = useState(1400);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const desktopMedia = window.matchMedia(DESKTOP_QUERY);
    const motionMedia = window.matchMedia(REDUCED_MOTION_QUERY);

    const sync = () => {
      setIsDesktop(desktopMedia.matches);
      setReducedMotion(motionMedia.matches);
    };

    sync();
    desktopMedia.addEventListener("change", sync);
    motionMedia.addEventListener("change", sync);

    return () => {
      desktopMedia.removeEventListener("change", sync);
      motionMedia.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop) {
      setTranslateX(0);
      return;
    }

    const measure = () => {
      const viewport = viewportRef.current;
      const viewportWidth = viewport?.clientWidth ?? 0;
      const viewportStyle = viewport ? window.getComputedStyle(viewport) : null;
      const viewportPaddingX = viewportStyle
        ? Number.parseFloat(viewportStyle.paddingLeft) +
          Number.parseFloat(viewportStyle.paddingRight)
        : 0;
      const visibleTrackWidth = Math.max(0, viewportWidth - viewportPaddingX);
      const trackWidth = trackRef.current?.scrollWidth ?? 0;
      const viewportHeight = window.innerHeight;
      const availableHeight = Math.max(
        420,
        viewportHeight - HEADER_OFFSET - SHELL_VERTICAL_GAP,
      );
      const nextStickyHeight = clamp(
        Math.round(viewportHeight * 0.76),
        MIN_SHELL_HEIGHT,
        availableHeight,
      );
      const nextLockStart = Math.max(
        HEADER_OFFSET + 16,
        Math.round((viewportHeight - nextStickyHeight) / 2),
      );
      const nextMaxTravel = reducedMotion
        ? 0
        : Math.max(0, trackWidth - visibleTrackWidth);
      const nextSectionHeight = Math.ceil(nextStickyHeight + nextMaxTravel);

      setLockStart(nextLockStart);
      setShellHeight(nextStickyHeight);
      setMaxTravel(nextMaxTravel);
      setSectionHeight(nextSectionHeight);
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    if (viewportRef.current) resizeObserver.observe(viewportRef.current);
    if (trackRef.current) resizeObserver.observe(trackRef.current);

    window.addEventListener("resize", measure);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [isDesktop, reducedMotion]);

  useEffect(() => {
    if (!isDesktop || reducedMotion || maxTravel <= 0) {
      setTranslateX(0);
      return;
    }

    let rafId = 0;

    const sync = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const nextTranslate = clamp(lockStart - rect.top, 0, maxTravel);

      setTranslateX((current) =>
        Math.abs(current - nextTranslate) < 0.5 ? current : nextTranslate,
      );
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        sync();
      });
    };

    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isDesktop, lockStart, maxTravel, reducedMotion]);

  return {
    isDesktop,
    reducedMotion,
    lockStart,
    shellHeight,
    maxTravel,
    sectionHeight,
    translateX,
    sectionRef,
    viewportRef,
    trackRef,
  };
}
