"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/cn";
import { POSTER_HOME_HERO_MEDIA } from "./assets";

export function PosterHeroShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);

    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setVideoReady(false);
      setVideoError(false);
    }
  }, [reducedMotion]);

  useEffect(() => {
    const video = videoRef.current;

    if (!video || reducedMotion) {
      return;
    }

    let cancelled = false;

    const markReady = () => {
      if (!cancelled) {
        setVideoReady(true);
        setVideoError(false);
      }
    };

    const markError = () => {
      if (!cancelled) {
        setVideoReady(false);
        setVideoError(true);
      }
    };

    setVideoError(false);

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      markReady();
    } else {
      setVideoReady(false);
    }

    const playVideo = async () => {
      try {
        await video.play();
        if (!video.paused) {
          markReady();
        }
      } catch {
        // Keep the poster fallback visible, but don't permanently mark the
        // source as failed just because autoplay was deferred.
      }
    };

    void playVideo();

    return () => {
      cancelled = true;
    };
  }, [reducedMotion]);

  const showPosterFallback = reducedMotion || videoError || !videoReady;

  return (
    <div className="absolute inset-0">
      {reducedMotion ? (
        <Image
          src={POSTER_HOME_HERO_MEDIA.poster}
          alt={POSTER_HOME_HERO_MEDIA.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] md:object-[62%_center] lg:object-center"
        />
      ) : (
        <>
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={POSTER_HOME_HERO_MEDIA.poster}
            aria-label={POSTER_HOME_HERO_MEDIA.alt}
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
            onError={() => setVideoError(true)}
            className="h-full w-full object-cover object-[68%_center] md:object-[62%_center] lg:object-center"
          >
            <source src={POSTER_HOME_HERO_MEDIA.src} type="video/mp4" />
          </video>

          <Image
            src={POSTER_HOME_HERO_MEDIA.poster}
            alt=""
            fill
            priority
            sizes="100vw"
            aria-hidden="true"
            className={cn(
              "object-cover object-[68%_center] transition-opacity duration-300 md:object-[62%_center] lg:object-center",
              showPosterFallback ? "opacity-100" : "opacity-0",
            )}
          />
        </>
      )}
    </div>
  );
}
