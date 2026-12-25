"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, Link2, X } from "lucide-react";
import { media } from "@/lib/work-media";
import type { MediaKey } from "@/lib/work-media";
import { covers, coverOrder, Wipe } from "./covers";
import { coverFonts } from "./fonts";
import "./work.css";
import {
  alsoWorkedWith,
  industries,
  industryNames,
  services,
  type Industry,
  type Service,
  type Shot,
} from "@/lib/work-data";
import { mergeStudio, plain, type CaseStudy, type NewBrand, type WallWork } from "@/lib/work-new";

type Filter = { industry: Industry | null; service: Service | null };

const industryKeys = Object.keys(industries) as Industry[];
const serviceKeys = Object.keys(services) as Service[];
const src = (key: string) => `/work-media/${key}.webp`;
const isVideo = (key: string) => /-v\d$/.test(key);

const matches = (w: { industry: Industry | null; services: Service[] }, f: Filter) =>
  (!f.industry || w.industry === f.industry) && (!f.service || w.services.includes(f.service));

/** Rows of three. What is left over goes first, larger, so the wall never ends with a hole. */
function spans(count: number): number[] {
  if (count === 1) return [12];
  const lead = count % 3 === 2 ? [7, 5] : count % 3 === 1 ? [7, 5, 5, 7] : [];
  return [...lead, ...Array<number>(count - lead.length).fill(4)];
}

let openedOnce = false;

/** Rises into place when it is scrolled to. Without scripts, or with reduced motion, it is simply there. */
function Tile({ span, col, children }: { span: number; col: number; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) {
      // Already on screen: still when the page opens, rising when a filter brings it in.
      if (openedOnce) el.classList.add("tile-in");
      return;
    }
    el.classList.add("tile-wait");
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.classList.replace("tile-wait", "tile-in");
      io.disconnect();
    }, { rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <article ref={ref} style={{ animationDelay: `${col * 80}ms` }} className={`col-span-12 min-w-0 md:col-span-6 ${spanClass[span]}`}>{children}</article>;
}

const brandLink = "min-h-11 cursor-pointer text-left text-[18px] font-bold underline decoration-white/35 decoration-2 underline-offset-[6px] hover:decoration-[#6495ED] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#6495ED] lg:min-h-0 lg:text-[19px]";
const coverBox = "relative isolate h-[350px] overflow-hidden md:h-[380px] rounded-[20px] bg-[#1a1a1a] [container-type:size] lg:h-[430px]";
const nameRow = "group mt-3 flex w-full cursor-pointer items-start justify-between gap-5 rounded-lg pb-2 text-left text-white focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#6495ED]";

function NameLine({ name, headline }: { name: string; headline: string }) {
  return (
    <>
      <span className="min-w-0">
        <span className="block text-[20px] font-bold leading-tight tracking-tight">{name}</span>
        <span className="mt-1 block text-[16px] leading-snug text-gray-300">{headline}</span>
      </span>
      <span className="mt-0.5 inline-flex shrink-0 items-center gap-2 text-[16px] font-semibold underline decoration-[#6495ED] decoration-2 underline-offset-[6px]">
        See the work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */

function Recording({ shot, className = "" }: { shot: Shot; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [w, h] = media[shot.key];

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={`/work-media/${shot.key}.mp4`}
      poster={src(shot.key)}
      width={w}
      height={h}
      muted
      loop
      playsInline
      preload="none"
      aria-label={shot.alt}
      className={`h-auto w-full ${className}`}
    />
  );
}

function Shown({ shot, sizes, className = "" }: { shot: Shot; sizes: string; className?: string }) {
  if (isVideo(shot.key)) return <Recording shot={shot} className={className} />;
  const [w, h] = media[shot.key];
  return <Image src={src(shot.key)} alt={shot.alt} width={w} height={h} sizes={sizes} className={`h-auto w-full ${className}`} />;
}

/* ------------------------------------------------------------------ */
/* Tiles                                                               */
/* ------------------------------------------------------------------ */

const spanClass: Record<number, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  12: "lg:col-span-12",
};

function Exhibit({ work, onOpen }: { work: WallWork; onOpen: (id: string) => void }) {
  return (
    <>
      <div role="img" aria-label={`Cover for ${work.name}: ${work.headline}`} className={coverBox}>
        {work.cover ? <Image src={work.cover} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" /> : covers[work.id]?.el ?? (work.shots[0] && <Image src={src(work.shots[0].key)} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" />)}
      </div>
      <button type="button" onClick={() => onOpen(work.id)} className={nameRow}><NameLine name={work.name} headline={work.headline} /></button>
    </>
  );
}

/** A brand added at /studio. Its cover is the picture uploaded there. */
function NewExhibit({ brand }: { brand: NewBrand }) {
  return (
    <Link href={`/work/${brand.id}`} className="group block rounded-[20px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#6495ED]">
      <span className={`block ${coverBox}`}>
        {brand.image ? (
          <Image src={brand.image} alt={`Cover for ${brand.name}`} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        ) : (
          <span className="f-anton absolute inset-0 flex items-end bg-[#6495ED] p-6 text-[min(15cqw,24cqh)] leading-[0.98] text-[#0A0A0A]">{brand.name}</span>
        )}
      </span>
      <span className={nameRow}><NameLine name={brand.name} headline={brand.headline} /></span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* One brand, opened                                                   */
/* ------------------------------------------------------------------ */

function Opened({
  work,
  hasCase,
  onClose,
  onStep,
}: {
  work: WallWork;
  hasCase: boolean;
  onClose: () => void;
  onStep: (by: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copied = copiedId === work.id;

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    ref.current?.scrollTo(0, 0);
  }, [work.id]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${location.origin}${location.pathname}#${work.id}`);
      setCopiedId(work.id);
    } catch {
      setCopiedId(null);
    }
  };

  const round =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-current/40 transition-colors hover:border-current focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-current";

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby="opened-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onStep(1);
        if (e.key === "ArrowLeft") onStep(-1);
      }}
      style={{ background: work.bg, color: work.fg }}
      className="opened fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-[1080px] overflow-y-auto overscroll-contain p-0 backdrop:bg-black/70 lg:w-[86vw]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 sm:px-10" style={{ background: work.bg }}>
        <p className="text-base leading-snug"><strong>{work.name}</strong><span className="hidden opacity-80 sm:inline">, {work.what}</span></p>
        <div className="flex gap-2">
          <button type="button" className={round} onClick={() => onStep(-1)} aria-label="Previous brand"><ArrowLeft className="h-5 w-5" /></button>
          <button type="button" className={round} onClick={() => onStep(1)} aria-label="Next brand"><ArrowRight className="h-5 w-5" /></button>
          <button type="button" className={round} onClick={() => ref.current?.close()} aria-label="Close"><X className="h-5 w-5" /></button>
        </div>
      </div>

      <div className="px-5 pb-14 pt-4 sm:px-10">
        <h2 id="opened-title" className="max-w-[16ch] text-balance text-[38px] font-bold leading-[1.02] tracking-[-0.035em] sm:text-[64px]">{work.headline}</h2>
        <p className="mt-5 text-lg opacity-90">{work.services.map((s) => services[s].name).join(", ")}</p>

        <table className="mt-10 w-full border-collapse text-left text-[17px] leading-relaxed">
          <tbody>
            {([
              ["What was stuck", work.stuck],
              ["What we did", <ol key="did" className="space-y-2.5">{work.did.map((d, i) => <li key={d} className="grid grid-cols-[1.5rem_1fr]"><span className="font-bold tabular-nums">{i + 1}</span><span>{d}</span></li>)}</ol>],
              ["What changed", <span key="now" className="font-semibold">{work.now}</span>],
              ["Source", work.source],
            ] as [string, React.ReactNode][]).map(([k, v]) => (
              <tr key={k} className="block border-t border-current/30 py-4 md:table-row md:py-0">
                <th scope="row" className="block pb-1 align-top font-bold md:table-cell md:w-[220px] md:py-5 md:pr-8">{k}</th>
                <td className="block align-top md:table-cell md:py-5"><div className="max-w-[62ch]">{v}</div></td>
              </tr>
            ))}
          </tbody>
        </table>

        {work.shots.length + work.pictures.length === 0 ? (
          <div className="relative mt-12 h-[460px] overflow-hidden rounded-2xl [container-type:size]">{covers[work.id]?.el}</div>
        ) : (
          <>
          <h3 className="mt-12 border-t border-current/30 pt-8 text-2xl font-bold tracking-tight">The work itself</h3>
          <div className="mt-6 gap-6 sm:columns-2">
            {work.pictures.map((p) => (
              <figure key={p.url} className={`mb-7 break-inside-avoid ${p.w / p.h > 1.9 ? "sm:[column-span:all]" : ""}`}>
                <div className="overflow-hidden rounded-2xl bg-white shadow-[0_14px_44px_rgba(0,0,0,.22)]">
                  <Image src={p.url} alt={p.cap ?? `${work.name} work`} width={p.w} height={p.h} sizes="(min-width: 640px) 1000px, 100vw" className="h-auto w-full" />
                </div>
                {p.cap && <figcaption className="mt-2.5 text-[15px]">{p.cap}</figcaption>}
              </figure>
            ))}
            {work.shots.map((s) => {
              const wide = media[s.key][0] / media[s.key][1] > 1.9;
              return (
                <figure key={s.key} className={`mb-7 break-inside-avoid ${wide ? "sm:[column-span:all]" : ""}`}>
                  <div className="overflow-hidden rounded-2xl bg-white shadow-[0_14px_44px_rgba(0,0,0,.22)]">
                    <Shown shot={s} sizes={wide ? "(min-width: 1024px) 1000px, 100vw" : "(min-width: 640px) 480px, 100vw"} />
                  </div>
                  {s.cap && <figcaption className="mt-2.5 text-[15px]">{s.cap}</figcaption>}
                </figure>
              );
            })}
          </div>
          </>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-current/30 pt-8">
          <Link href="/contact" style={{ background: work.fg, color: work.bg }} className="inline-flex min-h-12 items-center gap-2 rounded-xl px-6 text-base font-bold">
            I want this for my brand <ArrowRight className="h-4 w-4" />
          </Link>
          {hasCase && (
            <Link href={`/work/${work.slug}`} className="inline-flex min-h-12 items-center rounded-xl border border-current/50 px-6 text-base font-bold hover:border-current">
              Read the full case study
            </Link>
          )}
          <button type="button" onClick={copy} className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl px-4 text-base font-semibold underline-offset-4 hover:underline">
            <Link2 className="h-5 w-5" /> <span aria-live="polite">{copied ? "Link copied" : "Copy link to this brand"}</span>
          </button>
        </div>
      </div>
    </dialog>
  );
}

/* ------------------------------------------------------------------ */
/* The scratch card at the top                                         */
/* ------------------------------------------------------------------ */

const under: MediaKey[] = [
  "raymond-2", "cottage-1", "sitaram-1", "aure-shelf", "bee-1", "tokii-2", "mactac-bow",
  "gansky-1", "nooranshi-1", "jeveleir-bangle", "labeldua-home", "ronnie-2", "push-3", "paan-2",
  "sethi-reel-1", "gabru-home", "cottage-2", "sitaram-3", "seat-home", "caras-shelf", "nooranshi-2",
];

async function foil(g: CanvasRenderingContext2D, w: number, h: number) {
  const base = g.createLinearGradient(0, 0, w, h);
  [[0, "#9aa1a8"], [0.16, "#dfe3e6"], [0.3, "#aab0b6"], [0.46, "#f1f3f4"], [0.6, "#b3b9be"], [0.78, "#e4e7ea"], [1, "#949ba2"]].forEach(([p, c]) => base.addColorStop(p as number, c as string));
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  const k = w / g.canvas.clientWidth;

  // the small security print every scratch card has
  g.save();
  g.rotate(-0.2);
  g.font = `700 ${11 * k}px system-ui, sans-serif`;
  g.fillStyle = "rgba(70,80,92,.2)";
  const word = "GO DIGITAL   ";
  const step = g.measureText(word).width;
  for (let y = -h * 0.1, r = 0; y < h * 1.4; y += 22 * k, r++)
    for (let x = -w * 0.3 - (r % 2) * step * 0.5; x < w * 1.1; x += step) g.fillText(word, x, y);
  g.restore();

  // grain
  const n = document.createElement("canvas");
  n.width = n.height = 160;
  const q = n.getContext("2d");
  if (q) {
    const d = q.createImageData(160, 160);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = Math.random() > 0.5 ? 255 : 0;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = Math.random() * 38;
    }
    q.putImageData(d, 0, 0);
    const pat = g.createPattern(n, "repeat");
    if (pat) {
      g.fillStyle = pat;
      g.fillRect(0, 0, w, h);
    }
  }

  // the words
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-anton").trim() || getComputedStyle(g.canvas).getPropertyValue("--font-anton").trim() || "Impact";
  try {
    await document.fonts.load(`100px ${family}`);
  } catch {}
  const phone = g.canvas.clientWidth < 700;
  const lines = phone ? ["PLEASE", "TOUCH", "THE", "WORK."] : ["PLEASE TOUCH", "THE WORK."];
  g.textAlign = "left";
  g.textBaseline = "alphabetic";
  let size = 100;
  g.font = `${size}px ${family}, Impact, sans-serif`;
  const widest = Math.max(...lines.map((l) => g.measureText(l).width));
  size = Math.min((w * (phone ? 0.86 : 0.91) * size) / widest, (h * (phone ? 0.56 : 0.6)) / lines.length);
  g.font = `${size}px ${family}, Impact, sans-serif`;
  // the same left edge as the cards below
  const cw = g.canvas.clientWidth;
  const edge = (Math.max(0, (cw - 1500) / 2) + (cw < 768 ? 16 : 32) - size / k * 0.03) * k;
  const top = h * (phone ? 0.49 : 0.53) - (lines.length * size * 1.04) / 2 + size * 0.86;
  lines.forEach((l, i) => {
    const y = top + i * size * 1.04;
    g.fillStyle = "rgba(255,255,255,.75)";
    g.fillText(l, edge, y + 3 * k);
    g.fillStyle = "#0A0A0A";
    g.fillText(l, edge, y);
  });
}

function ScratchCard() {
  const [round, setRound] = useState(0);
  const [clear, setClear] = useState(false);
  const [used, setUsed] = useState(false);
  const layer = useRef<HTMLDivElement>(null);

  const crumb = (x: number, y: number) => {
    const l = layer.current;
    if (!l || Math.random() > 0.4 || l.childElementCount > 60) return;
    const c = document.createElement("i");
    const s = 4 + Math.random() * 9;
    c.className = "crumb";
    c.style.cssText = `left:${x + (Math.random() - 0.5) * 70}px;top:${y + 20}px;width:${s}px;height:${s * 0.6}px;background:${Math.random() > 0.5 ? "#c9ced2" : "#8d949b"};border-radius:40% 60% 50% 40%;--cx:${(Math.random() - 0.5) * 120}px`;
    c.onanimationend = () => c.remove();
    l.appendChild(c);
  };

  return (
    <section className="relative h-[74svh] min-h-[500px] overflow-hidden bg-[#0A0A0A]">
      <h1 className="sr-only">Please touch the work. Ads, Shopify stores, social media, Amazon and SEO by Go Digital for D2C and retail brands.</h1>
      <Wipe
        key={round}
        paint={foil}
        before={<div className="foil-first h-full"><p className="f-anton"><span>Please </span><span>touch </span><i /><span>the </span><span>work.</span></p></div>}
        size={0.2}
        rough
        clearAt={0.6}
        demo={round === 0 ? [[0.84, 0.68], [0.96, 0.6], [0.83, 0.78], [0.97, 0.72], [0.84, 0.9], [0.97, 0.84]] : undefined}
        onStart={() => setUsed(true)}
        onMove={crumb}
        onClear={() => setClear(true)}
        className="cursor-grab"
      >
        <div className="grid h-full grid-cols-3 gap-1 sm:grid-cols-5 lg:grid-cols-7" aria-hidden>
          {under.map((n) => (
            <div key={n} className="relative min-h-0 overflow-hidden">
              <Image src={src(n)} alt="" fill sizes="(min-width: 1024px) 15vw, 34vw" className="object-cover object-top" />
            </div>
          ))}
        </div>
      </Wipe>
      <div ref={layer} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" />
      <div className={`pointer-events-none absolute inset-x-0 bottom-6 mx-auto flex max-w-[1500px] px-4 md:px-8 transition-opacity duration-500 ${used && !clear ? "opacity-0" : ""}`}>
        {clear ? (
          <button type="button" onClick={() => { setClear(false); setRound(round + 1); }} className="pointer-events-auto min-h-12 cursor-pointer rounded-full bg-white px-6 text-base font-bold text-black shadow-xl">Scratch it again</button>
        ) : (
          <p className="rounded-full bg-[#0A0A0A] px-6 py-3.5 text-base font-bold text-white">Scratch here. It’s all real client work underneath.</p>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Row({ label, name, value, children }: { label: string; name: string; value: string | null; children: React.ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  // On a phone the row scrolls sideways: keep the chosen button in sight.
  useEffect(() => {
    const el = list.current;
    const on = el?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (el && on) el.scrollLeft = on.offsetLeft - el.offsetLeft - (el.clientWidth - on.offsetWidth) / 2;
  }, [value]);
  return (
    <div role="group" aria-label={`Filter by ${name}`} className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center md:gap-5">
      <span className="w-[104px] shrink-0 text-base font-semibold text-gray-300">{label}</span>
      <div ref={list} className="no-bar -mx-4 flex min-w-0 gap-2 overflow-x-auto px-4 py-0.5 md:mx-0 md:flex-wrap md:px-0">{children}</div>
    </div>
  );
}

function Picker<K extends string>({ label, value, all, items, onPick }: { label: string; value: K | null; all: string; items: [K, string][]; onPick: (k: K | null) => void }) {
  return (
    <span className="relative min-w-0">
      <select
        aria-label={label}
        value={value ?? ""}
        onChange={(e) => onPick((e.target.value || null) as K | null)}
        className={`h-11 w-full min-w-0 cursor-pointer appearance-none truncate rounded-full border pl-4 pr-9 text-base font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#6495ED] ${value ? "border-[#6495ED] bg-[#6495ED] text-black" : "border-white/30 bg-[#0A0A0A] text-white hover:border-white"}`}
      >
        <option value="" className="bg-white text-black">{all}</option>
        {items.map(([k, t]) => <option key={k} value={k} className="bg-white text-black">{t}</option>)}
      </select>
      <ChevronDown aria-hidden className={`pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 ${value ? "text-black" : "text-white"}`} />
    </span>
  );
}

function Pill({ on, n, onClick, children }: { on: boolean; n: number; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 text-[15px] font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#6495ED] ${
        on ? "border-[#6495ED] bg-[#6495ED] text-black" : "border-white/30 text-white hover:border-white"
      }`}
    >
      {children} <span className="font-medium opacity-75">{n}</span>
    </button>
  );
}

export default function WorkClient({ initialCaseStudies }: { initialCaseStudies: CaseStudy[] }) {
  const { fresh, hung, numbers } = useMemo(() => {
    const m = mergeStudio(initialCaseStudies);
    return { fresh: m.fresh, numbers: m.numbers, hung: m.wall.sort((a, b) => coverOrder.indexOf(a.id) - coverOrder.indexOf(b.id)) };
  }, [initialCaseStudies]);
  const [filter, setFilter] = useState<Filter>({ industry: null, service: null });
  const [openId, setOpenId] = useState<string | null>(null);
  const wall = useRef<HTMLDivElement>(null);
  const zone = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [slim, setSlim] = useState(false);

  // A refresh starts at the banner, not where the last visit stopped. Coming back from a case study still returns to the same spot.
  useEffect(() => {
    if (openedOnce) return;
    openedOnce = true;
    const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (nav?.type === "back_forward") return;
    const home = () => window.scrollTo({ top: 0, behavior: "instant" });
    if (nav?.type === "reload" && performance.now() < 10000) home();
    // For a moment, undo any jump the visitor didn't make.
    const hands = ["wheel", "touchstart", "pointerdown", "keydown"];
    const stop = () => {
      window.removeEventListener("scroll", home);
      hands.forEach((h) => window.removeEventListener(h, stop));
    };
    window.addEventListener("scroll", home);
    hands.forEach((h) => window.addEventListener(h, stop, { passive: true }));
    const t = window.setTimeout(stop, 1200);
    return () => {
      window.clearTimeout(t);
      stop();
    };
  }, []);
  useEffect(() => {
    window.history.scrollRestoration = "auto";
    const leave = () => {
      window.history.scrollRestoration = "manual";
    };
    window.addEventListener("pagehide", leave);
    return () => window.removeEventListener("pagehide", leave);
  }, []);

  // The full filter scrolls away with the page. While the wall is on screen, a slim one takes its place.
  useEffect(() => {
    let raf = 0;
    const look = () => {
      raf = 0;
      if (!wall.current || !zone.current || !bar.current) return;
      const h = bar.current.offsetHeight;
      setSlim(wall.current.getBoundingClientRect().top <= h + 13 && zone.current.getBoundingClientRect().bottom > h + 120);
    };
    const ask = () => {
      raf ||= requestAnimationFrame(look);
    };
    look();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);

  // Read a shared link once: /work?sell=food&want=ads or /work#raymond
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(window.location.search);
      const i = q.get("sell") as Industry;
      const s = q.get("want") as Service;
      setFilter({ industry: i in industries ? i : null, service: s in services ? s : null });
      const id = window.location.hash.slice(1);
      setOpenId(id || null);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const write = (f: Filter, id: string | null) => {
    const q = new URLSearchParams();
    if (f.industry) q.set("sell", f.industry);
    if (f.service) q.set("want", f.service);
    const qs = q.toString();
    try {
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${id ? `#${id}` : ""}`);
    } catch {}
  };

  // New brands from /studio first, then the wall in its own order.
  const everyone = useMemo(() => [...fresh, ...hung], [fresh, hung]);
  const freshNames = new Set(fresh.map((b) => plain(b.name)));

  const choose = (next: Partial<Filter>) => {
    let f = { ...filter, ...next };
    // Nothing for that pair: keep what was just pressed and let the other one go.
    if (!everyone.some((w) => matches(w, f))) f = { industry: null, service: null, ...next };
    setFilter(f);
    write(f, null);
    // From the slim bar the visitor is deep in the wall, so start the new list at its top.
    if (slim)
      requestAnimationFrame(() => {
        const top = (wall.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
        window.scrollTo({ top: top - (bar.current?.offsetHeight ?? 0) - 12, behavior: "instant" });
      });
  };

  const open = useCallback((id: string | null) => {
    setOpenId(id);
    write(filter, id);
  }, [filter]);

  const shown = useMemo(() => hung.filter((w) => matches(w, filter)), [hung, filter]);
  const filtered = Boolean(filter.industry || filter.service);
  const wallNow = useMemo(() => everyone.filter((w) => matches(w, filter)), [everyone, filter]);
  const sizes = spans(wallNow.length);
  const published = new Set(initialCaseStudies.map((c) => c.id));
  const opened = hung.find((w) => w.id === openId);
  const step = (by: number) => {
    const list = shown.some((w) => w.id === openId) ? shown : hung;
    const at = list.findIndex((w) => w.id === openId);
    open(list[(at + by + list.length) % list.length].id);
  };

  const count = (f: Filter, alone: Filter) => everyone.filter((w) => matches(w, f)).length || everyone.filter((w) => matches(w, alone)).length;
  const inService = (k: Service | null) => count({ industry: filter.industry, service: k }, { industry: null, service: k });
  const inIndustry = (k: Industry | null) => count({ industry: k, service: filter.service }, { industry: k, service: null });
  return (
    <main className={`${coverFonts} min-h-screen bg-[#0A0A0A] pb-24`}>
      <ScratchCard />

      {/* THE SLIM FILTER: solid behind the header, so nothing slides past above it */}
      <div ref={bar} inert={!slim} className={`fixed inset-x-0 top-0 z-40 border-b border-white/15 bg-[#0A0A0A] pt-[86px] transition-opacity duration-200 ${slim ? "" : "pointer-events-none opacity-0"}`}>
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 items-center gap-2.5 px-4 pb-3 text-white md:flex md:gap-3 md:px-8">
          <Picker label="What we did" value={filter.service} onPick={(k) => choose({ service: k })} all="All services" items={serviceKeys.map((k) => [k, `${services[k].name} (${inService(k)})`])} />
          <Picker label="Industry" value={filter.industry} onPick={(k) => choose({ industry: k })} all="All industries" items={industryKeys.map((k) => [k, `${industryNames[k]} (${inIndustry(k)})`])} />
          {filtered && <button type="button" onClick={() => choose({ industry: null, service: null })} className="min-h-11 cursor-pointer px-2 text-base font-semibold underline decoration-white/40 decoration-2 underline-offset-[6px] hover:decoration-[#6495ED] focus-visible:outline-3 focus-visible:outline-[#6495ED] max-md:hidden">Show all</button>}
          <p className="ml-auto text-base text-gray-300 max-md:hidden">Showing {wallNow.length} of {everyone.length} brands</p>
        </div>
      </div>

      {/* THE FULL FILTER AND THE WALL */}
      <div ref={zone}>
      <div className="border-b border-white/15 bg-[#0A0A0A] py-5">
        <div className="mx-auto grid max-w-[1500px] gap-3 px-4 text-white md:px-8">
          <Row label="What we did" name="service" value={filter.service}>
            <Pill on={!filter.service} n={inService(null)} onClick={() => choose({ service: null })}>All</Pill>
            {serviceKeys.map((k) => (
              <Pill key={k} on={filter.service === k} n={inService(k)} onClick={() => choose({ service: filter.service === k ? null : k })}>{services[k].name}</Pill>
            ))}
          </Row>
          <Row label="Industry" name="industry" value={filter.industry}>
            <Pill on={!filter.industry} n={inIndustry(null)} onClick={() => choose({ industry: null })}>All</Pill>
            {industryKeys.map((k) => (
              <Pill key={k} on={filter.industry === k} n={inIndustry(k)} onClick={() => choose({ industry: filter.industry === k ? null : k })}>{industryNames[k]}</Pill>
            ))}
          </Row>
          <p className="sr-only" aria-live="polite">Showing {wallNow.length} of {everyone.length} brands</p>
        </div>
      </div>

      {/* THE WALL */}
      <section ref={wall} aria-label="Brands" className="mx-auto mt-3 max-w-[1500px] px-4 md:px-8">
        <div key={`${filter.industry}-${filter.service}`} className="grid grid-cols-12 gap-x-4 gap-y-8 lg:gap-x-5 lg:gap-y-10">
          {wallNow.map((w, i) => (
            <Tile key={w.id} span={sizes[i]} col={wallNow.length % 3 === 1 ? (i < 4 ? i % 2 : (i - 4) % 3) : wallNow.length % 3 === 2 ? (i < 2 ? i : (i - 2) % 3) : i % 3}>
              {w.kind === "work" ? <Exhibit work={w} onOpen={open} /> : <NewExhibit brand={w} />}
            </Tile>
          ))}
        </div>
        {!wallNow.length && (
          <div className="rounded-3xl bg-white/10 px-7 py-16 text-white">
            <p className="text-3xl font-bold tracking-tight">Nothing to show for that pair yet.</p>
            <button type="button" onClick={() => choose({ industry: null, service: null })} className="mt-5 min-h-12 cursor-pointer rounded-xl bg-white px-6 font-bold text-[#0A0A0A]">Show all the work</button>
          </div>
        )}
      </section>

      </div>

      {/* EVERY NUMBER */}
      <section className="mx-auto mt-24 max-w-[1500px] px-4 text-white md:mt-32 md:px-8">
        <h2 className="text-[36px] font-bold leading-[1.05] tracking-[-0.035em] md:text-[60px]">Every number, in one place</h2>
        <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-gray-300">And where each one comes from. Press a brand to see the work behind it.</p>
        <table className="mt-8 w-full border-collapse text-left lg:mt-12">
          <thead className="max-lg:sr-only">
            <tr className="text-base text-gray-300">
              {["Brand", "Result", "What it means", "What we did", "Source"].map((h) => <th key={h} scope="col" className="pb-4 pr-6 font-semibold last:pr-0">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {numbers.map((x) => {
              const w = everyone.find((q) => q.id === x.id);
              if (!w) return null;
              return (
                <tr key={x.id} className="border-t border-white/20 align-middle max-lg:grid max-lg:grid-cols-[minmax(0,1fr)_auto] max-lg:gap-x-4 max-lg:py-4 lg:hover:bg-white/[.06]">
                  <th scope="row" className="font-bold max-lg:order-1 lg:w-[19%] lg:py-5 lg:pr-6">
                    {w.kind === "work" ? (
                      <button type="button" onClick={() => open(w.id)} className={brandLink}>{w.name}</button>
                    ) : (
                      <Link href={`/work/${w.id}`} className={brandLink}>{w.name}</Link>
                    )}
                  </th>
                  <td className="f-anton whitespace-nowrap text-[30px] leading-none text-[#8FB4FF] max-lg:order-2 max-lg:self-center max-lg:text-right lg:w-[15%] lg:py-5 lg:pr-6 lg:text-[38px]">{x.figure}</td>
                  <td className="text-[16px] leading-snug max-lg:order-3 max-lg:col-span-2 lg:w-[23%] lg:py-5 lg:pr-6 lg:text-[17px]">{x.means}</td>
                  <td className="text-[16px] leading-snug text-gray-300 max-lg:hidden lg:w-[20%] lg:py-5 lg:pr-6">{w.services.map((k) => services[k].name).join(", ")}</td>
                  <td className="text-[15px] leading-snug text-gray-300 max-lg:order-4 max-lg:col-span-2 max-lg:mt-1.5 lg:py-5">{w.source.replace(/ Creator videos.*$/, "")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* EVERYONE ELSE */}
      <section className="mx-auto mt-24 max-w-[1500px] px-4 text-white md:mt-32 md:px-8">
        <h2 className="text-[36px] font-bold leading-[1.05] tracking-[-0.035em] md:text-[60px]">Also worked with</h2>
        <table className="mt-8 w-full border-collapse text-left md:mt-12">
          <thead className="sr-only"><tr><th scope="col">Industry</th><th scope="col">Brands</th></tr></thead>
          <tbody>
            {alsoWorkedWith.map(([k, list]) => [k, list.filter((n) => !freshNames.has(plain(n)))] as const).filter(([, names]) => names.length).map(([k, names]) => (
              <tr key={k} className="block border-t border-white/20 py-4 align-baseline md:table-row md:py-0">
                <th scope="row" className="block pb-1 text-base font-medium text-gray-300 md:table-cell md:w-[19%] md:py-5 md:pr-6">{k}</th>
                <td className="block text-[20px] font-semibold leading-snug tracking-tight md:table-cell md:py-5 md:text-[26px]">{names.map((n, i) => <span key={n}><span className="whitespace-nowrap">{n}{i < names.length - 1 ? "," : ""}</span> </span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-10 max-w-[70ch] text-[16px] leading-relaxed text-gray-300">We drew the covers on this page ourselves. The posts, ads and stores inside each brand are the real ones.</p>
      </section>

      {/* NEXT */}
      <section className="mx-auto mt-24 max-w-[1500px] md:mt-32 px-4 md:px-8">
        <div className="flex flex-col items-start justify-between gap-10 rounded-3xl bg-[#6495ED] p-8 text-[#0A0A0A] md:flex-row md:items-end md:p-14">
          <h2 className="max-w-[12ch] text-[42px] font-bold leading-[1.02] tracking-[-0.04em] md:text-[76px]">The next cover is yours to touch.</h2>
          <div className="max-w-[340px]">
            <p className="text-lg leading-snug">Show us your store, your page and your last ad. In 30 minutes we’ll tell you what we’d fix first.</p>
            <Link href="/contact" className="mt-6 inline-flex min-h-13 items-center gap-2 rounded-xl bg-[#0A0A0A] px-7 text-base font-bold text-white hover:bg-[#222]">
              Start your project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {opened && (
        <Opened
          work={opened}
          hasCase={Boolean(opened.slug && published.has(opened.slug))}
          onClose={() => open(null)}
          onStep={step}
        />
      )}
    </main>
  );
}
