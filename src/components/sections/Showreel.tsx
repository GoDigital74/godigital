"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Go Digital 2026 showreel: muted, looping, full width, right under the hero.
 * Desktop: the reel starts at 90% size and grows to 100% (from its bottom edge)
 * as the visitor scrolls into it. Plays only while on screen.
 */
export function Showreel() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        wrap,
        { scale: 0.9 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "top 25%",
            scrub: true,
          },
        }
      );
    });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 }
    );
    io.observe(video);

    return () => {
      io.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <section className="relative z-[1] bg-white" aria-label="Go Digital 2026 showreel">
      <div ref={wrapRef} className="w-full origin-bottom will-change-transform">
        <div className="relative overflow-hidden pt-[56.25%]">
          <video
            ref={videoRef}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            src="/videos/godigital-2026-recap.mp4"
            poster="/videos/godigital-2026-recap-poster.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Go Digital 2026 work recap: websites, social media, Meta and Google ads, D2C brands and Amazon USA"
          />
        </div>
      </div>
    </section>
  );
}
