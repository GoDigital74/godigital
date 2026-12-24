"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HLS_SRC = "/videos/showreel/reel.m3u8";
const MP4_FALLBACK = "/videos/godigital-2026-recap.mp4";
const POSTER = "/videos/showreel/poster.jpg";

/**
 * Hero stays pinned in the background while the showreel rises from below,
 * zooms open to full screen and covers it (hero shrinks and fades back).
 * Pass the hero as children: <Showreel><Hero /></Showreel>
 */
export function Showreel({ children }: { children?: ReactNode }) {
  const backRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Scroll animation
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const back = backRef.current;
    const section = sectionRef.current;
    const card = cardRef.current;
    const video = videoRef.current;
    if (!back || !section || !card || !video) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 1024px)",
        mobile: "(max-width: 1023px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { desktop, reduce } = ctx.conditions as { desktop: boolean; reduce: boolean };
        if (reduce) return;

        const startClip = desktop
          ? "inset(22% 24% 22% 24% round 28px)"
          : "inset(14% 12% 14% 12% round 18px)";

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(card, { clipPath: startClip }, { clipPath: "inset(0% 0% 0% 0% round 0px)" }, 0)
          .fromTo(video, { scale: 1.35 }, { scale: 1 }, 0)
          .fromTo(back, { scale: 1, opacity: 1, yPercent: 0 }, { scale: 0.86, opacity: 0.25, yPercent: -6 }, 0);
      },
    );

    return () => mm.revert();
  }, []);

  // Video loading (HLS for full quality) + play only while on screen
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    let hls: { destroy: () => void } | null = null;
    let loaded = false;
    let cancelled = false;

    const load = async () => {
      if (loaded) return;
      loaded = true;
      try {
        const { default: Hls } = await import("hls.js");
        if (cancelled) return;
        if (Hls.isSupported()) {
          const h = new Hls({ capLevelToPlayerSize: false, startLevel: -1 });
          h.on(Hls.Events.ERROR, (_e, data) => {
            if (data.fatal) {
              h.destroy();
              hls = null;
              video.src = MP4_FALLBACK;
            }
          });
          h.loadSource(HLS_SRC);
          h.attachMedia(video);
          hls = h;
          return;
        }
      } catch {
        /* fall through */
      }
      if (cancelled) return;
      video.src = video.canPlayType("application/vnd.apple.mpegurl") ? HLS_SRC : MP4_FALLBACK;
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          load();
          near.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(section);

    const vis = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          load();
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.2 },
    );
    vis.observe(cardRef.current!);

    return () => {
      cancelled = true;
      near.disconnect();
      vis.disconnect();
      hls?.destroy();
    };
  }, []);

  return (
    <div className="relative">
      {/* Content that gets covered (the hero) */}
      <div className="sticky top-0 z-0 overflow-hidden">
        <div ref={backRef} className="origin-top will-change-transform">
          {children}
        </div>
      </div>

      {/* Showreel rises over it */}
      <section
        ref={sectionRef}
        aria-label="Go Digital 2026 showreel"
        className="relative z-10 h-[170vh] lg:h-[230vh]"
      >
        <div className="sticky top-0 flex h-[100svh] w-full items-center">
          <div
            ref={cardRef}
            className="relative aspect-video w-full overflow-hidden bg-black will-change-[clip-path] lg:aspect-auto lg:h-full"
            style={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
          >
            <video
              ref={videoRef}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain will-change-transform"
              poster={POSTER}
              muted
              loop
              playsInline
              preload="none"
              aria-label="Go Digital 2026 work recap: websites, social media, Meta and Google ads, D2C brands and Amazon USA"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
