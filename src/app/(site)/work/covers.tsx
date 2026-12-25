"use client";

/* eslint-disable @next/next/no-img-element */
// Every brand gets its own cover, and every cover reacts to a hand.
// The covers are drawn for this page; the real client work is inside each one.

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

const A = (n: string) => `/work-media/${n}`;
const Img = ({ n, className = "", style }: { n: string; className?: string; style?: React.CSSProperties }) => (
  <img src={A(n)} alt="" loading="lazy" decoding="async" draggable={false} className={className} style={style} />
);

const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True once the element has been on screen. */
function useSeen<T extends HTMLElement>(amount = 0.4) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: amount });
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);
  return [ref, seen] as const;
}

const at = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top, u: (e.clientX - r.left) / r.width, v: (e.clientY - r.top) / r.height };
};

/** A mouse opens these covers by hovering, so only a finger toggles them. */
const byFinger = (e: React.MouseEvent) => (e.nativeEvent as globalThis.PointerEvent).pointerType !== "mouse";

/** What the hand should do. Leaves once it has been done. */
function Hint({ children, dark, off }: { children: ReactNode; dark?: boolean; off?: boolean }) {
  return (
    <span className={`pointer-events-none absolute bottom-6 left-6 z-20 flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-semibold leading-none transition-opacity duration-500 ${dark ? "bg-black text-white" : "bg-white text-black"} ${off ? "opacity-0" : ""}`}>
      <svg viewBox="0 0 24 24" className="hint-hand h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V12m0-1a1.5 1.5 0 0 1 3 0v2m0-.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.7-2.3L4.6 15.4a1.6 1.6 0 0 1 2.4-2L8 14.4" />
      </svg>
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- wipe */

/** A layer that a hand can wipe away. `paint` draws the layer. */
export function Wipe({
  paint,
  size,
  rough = false,
  children,
  before,
  demo,
  onStart,
  onMove,
  onClear,
  clearAt = 0.62,
  className = "",
}: {
  paint: (c: CanvasRenderingContext2D, w: number, h: number) => void | Promise<void>;
  /** Brush width as a share of the shorter side. */
  size: number;
  /** Scratched like foil instead of wiped like dust. */
  rough?: boolean;
  children?: ReactNode;
  /** Stands in for the layer until it has been painted, so what is underneath never shows early. */
  before?: ReactNode;
  /** A stroke drawn by itself the first time, in 0 to 1 coordinates. */
  demo?: [number, number][];
  onStart?: () => void;
  onMove?: (x: number, y: number) => void;
  onClear?: () => void;
  clearAt?: number;
  className?: string;
}) {
  const [box, seen] = useSeen<HTMLDivElement>(0.3);
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const touched = useRef(false);
  const cleared = useRef(false);
  const painted = useRef(false);
  const [gone, setGone] = useState(false);
  const [ready, setReady] = useState(false);

  const rub = useCallback((x: number, y: number) => {
    const c = canvas.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    const k = c.width / c.clientWidth;
    const w = Math.min(c.clientWidth, c.clientHeight) * size;
    const p = last.current ?? { x: x - 0.1, y };
    g.globalCompositeOperation = "destination-out";
    const dx = x - p.x;
    const dy = y - p.y;
    const len = Math.hypot(dx, dy) || 0.1;
    if (rough) {
      // a coin edge: many thin, uneven tracks side by side
      const nx = -dy / len;
      const ny = dx / len;
      g.lineCap = "round";
      for (let i = 0; i < 26; i++) {
        const o = (i / 25 - 0.5) * w;
        const edge = Math.abs(i / 25 - 0.5) * 2;
        if (edge > 0.72 && Math.random() < (edge - 0.72) * 3) continue;
        const ax = (Math.random() - 0.5) * w * 0.08;
        g.lineWidth = (w / 25) * (1.2 + Math.random() * 0.9) * k;
        g.beginPath();
        g.moveTo((p.x + nx * o + ax) * k, (p.y + ny * o + ax) * k);
        g.lineTo((x + nx * o + ax) * k, (y + ny * o - ax) * k);
        g.stroke();
      }
    } else {
      const n = Math.max(1, Math.ceil(len / (w * 0.09)));
      const R = (w / 2) * k;
      for (let i = 1; i <= n; i++) {
        const cx = (p.x + (dx * i) / n) * k;
        const cy = (p.y + (dy * i) / n) * k;
        const b = g.createRadialGradient(cx, cy, R * 0.6, cx, cy, R);
        b.addColorStop(0, "rgba(0,0,0,1)");
        b.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = b;
        g.fillRect(cx - R, cy - R, R * 2, R * 2);
      }
    }
    last.current = { x, y };
  }, [size, rough]);

  useEffect(() => {
    const c = canvas.current;
    const el = box.current;
    if (!c || !el || !seen) return;
    let live = true;
    let width = 0;
    const draw = async () => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      const k = Math.min(window.devicePixelRatio || 1, 1.5);
      c.width = el.clientWidth * k;
      c.height = el.clientHeight * k;
      const g = c.getContext("2d");
      if (!g) return;
      g.globalCompositeOperation = "source-over";
      await paint(g, c.width, c.height);
      if (!live) return;
      painted.current = true;
      setReady(true);
      if (demo && !touched.current && !still()) {
        const t0 = performance.now() + 500;
        const step = (t: number) => {
          if (!live || touched.current) return;
          const q = Math.min(Math.max((t - t0) / 1500, 0), 1) * (demo.length - 1);
          const i = Math.min(Math.floor(q), demo.length - 2);
          const f = q - i;
          if (t > t0) {
            const x = (demo[i][0] + (demo[i + 1][0] - demo[i][0]) * f) * el.clientWidth;
            const y = (demo[i][1] + (demo[i + 1][1] - demo[i][1]) * f) * el.clientHeight;
            rub(x, y);
            onMove?.(x, y);
          }
          if (q < demo.length - 1) requestAnimationFrame(step);
          else last.current = null;
        };
        last.current = null;
        requestAnimationFrame(step);
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => {
      live = false;
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen]);

  const check = () => {
    const c = canvas.current;
    const g = c?.getContext("2d", { willReadFrequently: false });
    if (!c || !g || cleared.current || !painted.current || !touched.current) return;
    const s = document.createElement("canvas");
    s.width = 32;
    s.height = 18;
    const q = s.getContext("2d");
    if (!q) return;
    q.drawImage(c, 0, 0, 32, 18);
    const d = q.getImageData(0, 0, 32, 18).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] < 90) n++;
    if (n / 576 > clearAt) {
      cleared.current = true;
      setGone(true);
      onClear?.();
    }
  };

  return (
    <div
      ref={box}
      className={`absolute inset-0 touch-pan-y select-none ${className}`}
      onPointerMove={(e) => {
        const p = at(e);
        if (!touched.current) {
          touched.current = true;
          last.current = null;
          onStart?.();
        }
        rub(p.x, p.y);
        onMove?.(p.x, p.y);
        if (Math.random() < 0.06) check();
      }}
      onPointerDown={(e) => {
        last.current = null;
        const p = at(e);
        touched.current = true;
        onStart?.();
        rub(p.x, p.y);
      }}
      onPointerLeave={() => {
        last.current = null;
        check();
      }}
    >
      {children}
      <canvas ref={canvas} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${gone ? "opacity-0 transition-opacity duration-700" : ready ? "" : "opacity-0"}`} />
      {before && <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300 ${ready ? "opacity-0" : ""}`}>{before}</div>}
    </div>
  );
}

/** Draws a picture over the whole canvas, like object-fit: cover. */
const cover = (name: string) => (g: CanvasRenderingContext2D, w: number, h: number) =>
  new Promise<void>((done) => {
    const i = new Image();
    i.onload = () => {
      const k = Math.max(w / i.width, h / i.height);
      g.drawImage(i, (w - i.width * k) / 2, (h - i.height * k) / 2, i.width * k, i.height * k);
      done();
    };
    i.onerror = () => done();
    i.src = A(name);
  });

/** On a narrow cover the dust is fitted to the width so the finger-written words stay whole; more dust fills above and below. */
const wide = cover("t-car-dust.webp");
const dust = (g: CanvasRenderingContext2D, w: number, h: number) => {
  if (w / h > 1.5) return wide(g, w, h);
  return new Promise<void>((done) => {
    const i = new Image();
    i.onload = () => {
      const k = (w * 1.06) / i.width;
      const ih = i.height * k;
      const x = (w - i.width * k) / 2;
      const y = (h - ih) / 2;
      // Only the plain edge of the picture is repeated, never the words.
      const sh = i.height * 0.2;
      const bh = sh * k;
      const band = (sy: number, top: number, flip: boolean) => {
        g.save();
        g.translate(x, flip ? top + bh : top);
        if (flip) g.scale(1, -1);
        g.drawImage(i, 0, sy, i.width, sh, 0, 0, i.width * k, bh + 0.5);
        g.restore();
      };
      for (let n = 0; n * bh < y; n++) {
        band(0, y - (n + 1) * bh, n % 2 === 0);
        band(i.height - sh, y + ih + n * bh, n % 2 === 0);
      }
      g.drawImage(i, x, y, i.width * k, ih);
      done();
    };
    i.onerror = () => done();
    i.src = A("t-car-dust.webp");
  });
};
const coat = cover("t-tongue-coat.webp");

/* -------------------------------------------------------------- covers */

function Ronnie() {
  const [on, set] = useState(false);
  return (
    <div className="absolute inset-0 bg-[#0a2350] text-white">
      <Wipe paint={dust} before={<div className="h-full bg-[#a2927c]" />} size={0.27} demo={[[0.06, 0.86], [0.3, 0.7], [0.18, 0.95], [0.42, 0.84]]} onStart={() => set(true)}>
        <Img n="t-car-clean.webp" className="absolute inset-0 h-full w-full object-cover" />
        <p className="f-anton absolute bottom-6 right-6 text-right text-[min(15cqw,30cqh)] leading-[0.94]">One garage<br />became two.</p>
      </Wipe>
      <Hint off={on}>Rub the dust off</Hint>
    </div>
  );
}

function Titan() {
  const box = useRef<HTMLDivElement>(null);
  const [on, set] = useState(false);
  const chart = (
    <div className="flex h-full flex-col items-center justify-center gap-[min(1.6cqw,2.4cqh)] font-black leading-none tracking-[0.1em] text-[#111]">
      {[["₹1 CR+", "22cqw"], ["IN ONE", "16cqw"], ["MONTH, ACROSS", "8cqw"], ["MORE THAN ONE STORE", "5cqw"], ["LOCAL ADS. REAL FOOTFALL.", "3.5cqw"]].map(([t, s]) => (
        <span key={t} className="whitespace-nowrap" style={{ fontSize: `min(${s}, ${parseFloat(s) * 1.05}cqh)` }}>{t}</span>
      ))}
    </div>
  );
  return (
    <div
      ref={box}
      className="titan @container absolute inset-0 touch-pan-y bg-white"
      onPointerMove={(e) => {
        const p = at(e);
        set(true);
        e.currentTarget.style.setProperty("--x", `${p.x}px`);
        e.currentTarget.style.setProperty("--y", `${p.y}px`);
      }}
    >
      <div className="absolute inset-0 blur-[13px]">{chart}</div>
      <div className="lens absolute inset-0">{chart}</div>
      <svg className="glasses pointer-events-none absolute left-0 top-0 h-[150px] w-[360px]" viewBox="0 0 360 150" fill="none" stroke="#111" strokeWidth="9" aria-hidden>
        <circle cx="90" cy="75" r="70" /><circle cx="270" cy="75" r="70" /><path d="M158 62 Q180 44 202 62" /><path d="M20 66 L2 56 M340 66 L358 56" strokeLinecap="round" />
      </svg>
      <Hint dark off={on}>Put the glasses on it</Hint>
    </div>
  );
}

function Tokii() {
  const [on, set] = useState(false);
  const tool = useRef<SVGSVGElement>(null);
  return (
    <div className="absolute inset-0 bg-[#12A594] text-[#4A0A18] hover:cursor-none">
      <Wipe
        paint={coat}
        before={<Img n="t-tongue-coat.webp" className="absolute inset-0 h-full w-full object-cover" />}
        size={0.24}
        demo={[[0.4, 0.05], [0.4, 0.8]]}
        onStart={() => set(true)}
        onMove={(x, y) => {
          if (tool.current) tool.current.style.transform = `translate(${x - 70}px, ${y - 24}px)`;
        }}
      >
        <Img n="t-tongue-pink.webp" className="absolute inset-0 h-full w-full object-cover" />
        <p className="f-titan absolute inset-x-0 top-[13%] text-center text-[min(8.4cqw,14cqh)] leading-[1.02]">Everyone brushes.<br />Who does<br />the tongue?</p>
        <p className="absolute inset-x-0 top-[68%] text-center text-[min(5.2cqw,26px)] font-bold">$3,500+ a month</p>
      </Wipe>
      <svg ref={tool} className="pointer-events-none absolute left-0 top-0 h-[460px] w-[140px] drop-shadow-[0_14px_14px_rgba(0,0,0,.3)]" style={{ transform: "translate(40%, -500px)" }} viewBox="0 0 140 460" aria-hidden>
        <path d="M6 14 Q70 92 134 14 L126 6 Q70 66 14 6 Z" fill="#fff" stroke="#cfd6d8" strokeWidth="2" />
        <path d="M60 58 H80 L84 200 Q92 330 86 460 H54 Q48 330 56 200 Z" fill="#fbfcfc" stroke="#cfd6d8" strokeWidth="2" />
        <path d="M66 210 V330" stroke="#dfe5e6" strokeWidth="10" strokeLinecap="round" />
      </svg>
      <Hint off={on}>Scrape it</Hint>
    </div>
  );
}

function Gabru() {
  const [t, setT] = useState(0);
  const [used, setUsed] = useState(false);
  const raf = useRef(0);
  const val = useRef(0);

  // Holding squeezes to the end. Letting go early takes it all the way back.
  const run = useCallback((to: 0 | 1) => {
    cancelAnimationFrame(raf.current);
    let p = performance.now();
    const f = (n: number) => {
      const d = (n - p) / (to ? 1700 : 450);
      p = n;
      val.current = to ? Math.min(1, val.current + d) : Math.max(0, val.current - d);
      setT(val.current);
      if (val.current !== to) raf.current = requestAnimationFrame(f);
    };
    raf.current = requestAnimationFrame(f);
  }, []);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const press = () => {
    setUsed(true);
    if (val.current >= 1) val.current = 0;
    run(1);
  };
  const leave = () => {
    if (val.current > 0 && val.current < 1) run(0);
  };
  const v = 2.5 + 7.5 * t;
  return (
    <div className="@container absolute inset-0 cursor-pointer select-none bg-[#C4161C] text-white" onPointerDown={press} onPointerUp={leave} onPointerLeave={leave} onPointerCancel={leave} onContextMenu={(e) => e.preventDefault()}>
      <p className="f-anton absolute right-6 top-6 text-right text-[min(21cqw,34cqh)] leading-[0.9] tabular-nums">₹{t >= 1 ? "10L+" : `${v.toFixed(1)}L`}</p>
      <p className="absolute right-6 top-[calc(24px+min(20cqw,33cqh))] max-w-[8ch] text-right text-xl font-semibold md:text-2xl">a month. Same face wash.</p>
      <div className="absolute bottom-[7%] left-[29cqw] h-[34%] w-[67cqw] origin-left" style={{ clipPath: `inset(-20% ${100 - Math.max(t * 100, 4)}% -20% 0 round 0 90px 90px 0)` }}>
        <Img n="t-smear.webp" className="h-full w-full object-fill" />
      </div>
      <Img n="t-tube.webp" className="absolute bottom-[1%] left-[4cqw] h-[88%] max-w-none origin-bottom transition-transform duration-150" style={{ transform: `rotate(${-6 + 3 * t}deg) scaleX(${1 - 0.13 * t})` }} />
      <Hint off={used}>Hold to squeeze</Hint>
    </div>
  );
}

function Cake() {
  const gap = 86400 / 250;
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const f = () => {
      const d = new Date();
      setNow(d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds());
    };
    f();
    const i = setInterval(f, 1000);
    return () => clearInterval(i);
  }, []);
  const left = now === null ? gap : Math.ceil(gap - (now % gap));
  const mm = Math.floor(left / 60);
  const ss = String(Math.floor(left % 60)).padStart(2, "0");
  return (
    <div className="absolute inset-0 bg-[#F3C9C6] text-[#4A1E22]">
      <Img n="sns-cake.webp" className="absolute inset-x-0 bottom-0 h-[58%] w-full object-cover object-[86%_50%] [mask-image:linear-gradient(transparent,#000_22%)]" />
      <div className="absolute inset-x-6 top-6">
        <p className="text-lg font-semibold leading-snug">On average, next order in</p>
        <p className="f-young text-[min(21cqw,22cqh)] leading-none tabular-nums" suppressHydrationWarning>{mm}:{ss}</p>
        <p className="mt-2 max-w-[30ch] text-base leading-snug">250+ orders a day means one goes out about every 5 minutes 46 seconds.</p>
      </div>
    </div>
  );
}

function Sethi() {
  const [u, setU] = useState(0.12);
  const [on, set] = useState(false);
  const year = Math.round(1950 + 76 * Math.min(1, Math.max(0, (u - 0.08) / 0.8)));
  const done = year >= 2026;
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none bg-[#E4B24A] text-[#14202E]" onPointerMove={(e) => { set(true); setU(at(e).u); }}>
      <p className="f-anton absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[min(44cqw,62cqh)] leading-none tabular-nums tracking-[-0.02em]">{year}</p>
      <Img n="t-watch.webp" className="absolute top-1/2 h-[86%] max-w-none transition-[left] duration-200 ease-out" style={{ left: `${18 + u * 64}%`, transform: `translate(-50%,-50%) rotate(${(u - 0.5) * 46}deg)` }} />
      <p className={`absolute bottom-6 left-6 max-w-[13ch] text-[min(7cqw,40px)] font-bold leading-[1.05] tracking-tight transition-opacity duration-500 ${done ? "" : "opacity-0"}`}>5x back on every rupee of ads</p>
      <p className="absolute right-6 top-6 z-10 rounded-full bg-[#14202E] px-4 py-2.5 text-[15px] font-semibold leading-none text-white">{done ? "Now open at 11:55 pm too" : "One counter, since 1950"}</p>
      <Hint dark off={on || done}>Wind it forward</Hint>
    </div>
  );
}

function Raymond() {
  const [open, set] = useState(false);
  return (
    <div className="absolute inset-0 cursor-pointer bg-[#B80F24]" onPointerEnter={(e) => e.pointerType === "mouse" && set(true)} onPointerLeave={(e) => e.pointerType === "mouse" && set(false)} onClick={(e) => byFinger(e) && set((o) => !o)}>
      <Img n="raymond-2.webp" className="absolute inset-0 h-full w-full object-cover object-top" />
      <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-[14cqw] pb-6 pt-24 text-center text-[min(7.4cqw,36px)] font-bold leading-[1.04] tracking-tight text-white">₹25L+ from one store, in 30 days</p>
      {[0, 1].map((i) => (
        <div key={i} className={`suit absolute inset-y-0 w-[56%] transition-transform duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)] ${i ? "right-0" : "left-0 z-10"}`} style={{ transform: open ? `translateX(${i ? 82 : -82}%) rotate(${i ? 4 : -4}deg)` : "none", clipPath: i ? "polygon(0 0,100% 0,100% 100%,0 100%)" : "polygon(0 0,74% 0,100% 44%,94% 100%,0 100%)" }}>
          {!i && [58, 76].map((y) => <i key={y} className="button absolute right-[13%] h-9 w-9 rounded-full" style={{ top: `${y}%` }} />)}
        </div>
      ))}
      <p className={`f-young pointer-events-none absolute left-6 top-6 z-20 max-w-[9ch] text-[min(10.5cqw,52px)] leading-[1.02] text-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`}>The address is on the inside.</p>
      <Hint off={open}>Unbutton it</Hint>
    </div>
  );
}

function Jeveleir() {
  const [u, setU] = useState(0.05);
  const [on, set] = useState(false);
  const day = Math.max(1, Math.min(30, Math.round(u * 32)));
  const t = (day - 1) / 29;
  return (
    <div className="absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#d9a877] text-white" onPointerMove={(e) => { set(true); setU(at(e).u); }}>
      <Img n="t-rose.webp" className="absolute inset-0 h-full w-full object-cover object-[43%_50%]" />
      <Img n="t-rose.webp" className="absolute inset-0 h-full w-full object-cover object-[43%_50%] [mask-image:linear-gradient(90deg,#000_28%,transparent_37%)] @2xl:[mask-image:linear-gradient(90deg,#000_34%,transparent_42%)]" style={{ opacity: t, filter: "sepia(1) saturate(.75) brightness(.58) contrast(1.1)" }} />
      <div className="absolute inset-0 bg-[linear-gradient(200deg,rgba(40,14,4,.72),transparent_52%)]" />
      <div className="absolute right-6 top-6 text-right">
        <p className="f-anton text-[min(15cqw,30cqh)] leading-none tabular-nums">Day {day}</p>
        <p className="f-serif mt-4 text-[min(6.6cqw,13cqh)] leading-[1]">Flowers get old.<br />Jeveleir’s don’t.</p>
      </div>
      <Hint off={on}>Move right, let time pass</Hint>
    </div>
  );
}

function Seat() {
  const [marks, setMarks] = useState<{ x: number; y: number; r: number; s: number; n: string }[]>([]);
  const full = marks.length >= 5;
  return (
    <div
      className="absolute inset-0 cursor-pointer select-none overflow-hidden text-white"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const m = { x: e.clientX - r.left, y: e.clientY - r.top, r: Math.random() * 360, s: 170 + Math.random() * 130, n: marks.length % 2 ? "t-paws.webp" : "t-coffee.webp" };
        setMarks(full ? [] : [...marks, m]);
      }}
    >
      <Img n="t-seat.webp" className="absolute inset-0 h-full w-full object-cover" />
      <p className="f-titan absolute left-6 top-6 max-w-[9ch] text-[min(10.5cqw,17cqh)] leading-[0.98] text-[#0F3F3B]">Go on. Spill something.</p>
      {marks.map((m, i) => (
        <span key={i} className="splat absolute" style={{ left: m.x, top: m.y, width: m.s, marginLeft: -m.s / 2, marginTop: -m.s / 2, rotate: `${m.r}deg` }}>
          <Img n={m.n} className="w-full mix-blend-multiply" />
        </span>
      ))}
      <div className={`absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)] ${full ? "" : "-translate-x-[101%]"}`}>
        <Img n="t-cover.webp" className="absolute inset-0 h-full w-full object-cover" />
        <p className="f-titan absolute inset-x-6 top-1/2 -translate-y-1/2 text-[min(13.5cqw,21cqh)] leading-[0.92]">500+ orders<br />later, still<br />clean.</p>
      </div>
      <Hint dark={!full} off={marks.length > 0 && !full}>{full ? "Tap to start again" : "Tap the seat"}</Hint>
    </div>
  );
}

function Coins() {
  const [n, setN] = useState(0);
  return (
    <div className="absolute inset-0 cursor-pointer select-none bg-[#CFE07A] text-[#1F3608]" onClick={() => setN(n + 1)}>
      <p className="f-anton absolute left-6 top-6 text-[min(20cqw,23cqh)] leading-[0.92]">₹1 in.<br />₹5.19<br />out.</p>
      <Img n="push-2.webp" className="absolute -bottom-[14%] -right-[14%] h-[62%] w-auto rounded-full object-cover [aspect-ratio:1]" />
      {n === 0 && <i className="coin absolute right-[12%] top-[9%]">₹1</i>}
      {n > 0 && (
        <span key={n}>
          <i className="coin coin-in absolute right-[12%] top-[9%]">₹1</i>
          {[0, 1, 2, 3, 4].map((i) => (
            <i key={i} className="coin coin-out absolute bottom-[24%] right-[24%]" style={{ "--dx": `${-60 - i * 62}px`, "--dy": `${-150 - ((i * 73) % 130)}px`, "--fall": `${40 + (i % 2) * 26}px`, animationDelay: `${0.45 + i * 0.09}s` } as React.CSSProperties}>₹1</i>
          ))}
          <i className="coin coin-out small absolute bottom-[24%] right-[24%]" style={{ "--dx": "40px", "--dy": "-190px", "--fall": "30px", animationDelay: ".95s" } as React.CSSProperties}>19p</i>
        </span>
      )}
      <Hint dark off={n > 0}>Put a rupee in</Hint>
    </div>
  );
}

function Aure() {
  const [on, set] = useState(1);
  return (
    <div className="absolute inset-0 flex text-white">
      {[["t-teal", "Wash.", "#2ba6b8"], ["t-lilac", "Feed.", "#b9a2e6"], ["t-orange", "Shield.", "#ff9d2e"]].map(([n, t, c], i) => (
        <div key={n} onPointerEnter={() => set(i)} onClick={() => set(i)} className="relative h-full min-w-0 cursor-pointer overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ flexGrow: on === i ? 4.2 : 1, flexBasis: 0, background: c }}>
          <Img n={`${n}.webp`} className="absolute left-1/2 top-1/2 h-full w-[max(100%,560px)] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover" />
          <p className={`f-young absolute bottom-5 left-5 hidden text-[64px] @2xl:block leading-none [text-shadow:0_2px_24px_rgba(0,0,0,.35)] transition-opacity duration-500 ${on === i ? "" : "opacity-0"}`}>{t}</p>
        </div>
      ))}
    </div>
  );
}

function Nooranshi() {
  const [up, set] = useState(false);
  return (
    <div className="absolute inset-0 cursor-pointer bg-[#17120C] text-[#F2D48E]" onPointerEnter={(e) => e.pointerType === "mouse" && set(true)} onPointerLeave={(e) => e.pointerType === "mouse" && set(false)} onClick={(e) => byFinger(e) && set((o) => !o)}>
      <Img n="nooranshi-1.webp" className="absolute inset-0 h-full w-full object-cover object-[50%_22%]" />
      <p className="f-young absolute inset-x-0 bottom-0 bg-gradient-to-t from-black to-transparent px-6 pb-6 pt-28 text-[min(8.4cqw,42px)] leading-[1.04]">2.25 lakh accounts saw this shutter go up.</p>
      <div className="shutter absolute inset-0 transition-transform duration-[1100ms] ease-[cubic-bezier(.6,0,.2,1)]" style={{ transform: up ? "translateY(-91%)" : "none" }}>
        <p className="f-marker absolute inset-x-0 top-[34%] -rotate-3 text-center text-[min(17cqw,24cqh)] leading-[0.95] text-[#C4161C]">Opening<br />soon</p>
        <i className="absolute bottom-0 left-0 h-7 w-full bg-gradient-to-b from-[#8c9093] to-[#54585b]" />
      </div>
      <Hint off={up}>Lift the shutter</Hint>
    </div>
  );
}

function SitaRam() {
  const [big, set] = useState(false);
  return (
    <div className="@container absolute inset-0 cursor-pointer select-none overflow-hidden bg-[#8E1418] text-[#FFE7B0]" onPointerEnter={(e) => e.pointerType === "mouse" && set(true)} onPointerLeave={(e) => e.pointerType === "mouse" && set(false)} onClick={(e) => byFinger(e) && set((o) => !o)}>
      <p className="f-titan absolute inset-x-6 top-6 text-[min(13.5cqw,16cqh)] leading-[0.95]">Papa’s favourite.</p>
      <p className="f-titan absolute inset-x-6 bottom-[74px] text-right text-[min(13.5cqw,16cqh)] leading-[0.95]">Beti’s reel.</p>
      <Img n="t-bhatura.webp" className="absolute left-1/2 top-1/2 w-[min(74cqw,82cqh)] max-w-none drop-shadow-[0_40px_50px_rgba(0,0,0,.5)] transition-transform duration-[1300ms] ease-[cubic-bezier(.34,1.5,.5,1)]" style={{ transform: `translate(-50%,-50%) scale(${big ? 1.12 : 0.5}) rotate(${big ? 14 : 0}deg)`, filter: "saturate(1.25) hue-rotate(-6deg)" }} />
      <Hint off={big}>Drop it in hot oil</Hint>
    </div>
  );
}

function Cottage() {
  const rail = useRef<HTMLDivElement>(null);
  const v = useRef({ x: 0, a: 0, w: 0, raf: 0 });
  const [on, set] = useState(false);
  useEffect(() => {
    const s = v.current;
    return () => cancelAnimationFrame(s.raf);
  }, []);
  const swing = () => {
    const s = v.current;
    if (s.raf) return;
    const f = () => {
      s.w += -0.045 * s.a - 0.05 * s.w;
      s.a += s.w;
      rail.current?.style.setProperty("--a", `${s.a.toFixed(2)}deg`);
      if (Math.abs(s.a) + Math.abs(s.w) > 0.04) s.raf = requestAnimationFrame(f);
      else s.raf = 0;
    };
    s.raf = requestAnimationFrame(f);
  };
  return (
    <div
      ref={rail}
      className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#F4AE2B] text-[#2A1503]"
      onPointerMove={(e) => {
        const x = at(e).x;
        const s = v.current;
        if (s.x) s.w = Math.max(-4, Math.min(4, s.w - (x - s.x) * 0.05));
        s.x = x;
        set(true);
        swing();
      }}
      onPointerLeave={() => { v.current.x = 0; }}
    >
      <i className="absolute left-0 top-[52px] h-3 w-full bg-gradient-to-b from-[#fff3d2] via-[#a88b57] to-[#5b4420]" />
      <div className="absolute inset-x-[4cqw] top-[34px] flex justify-between">
        {["cottage-1", "cottage-3", "cottage-2", "cottage-4"].map((n, i) => (
          <div key={n} className={`hanger relative w-[min(21.5cqw,30cqh)] origin-top ${i === 3 ? "max-md:hidden" : ""} max-md:w-[min(28cqw,34cqh)]`} style={{ "--k": 1 + (i % 3) * 0.22 } as React.CSSProperties}>
            <svg viewBox="0 0 200 84" className="w-full" fill="none" stroke="#3b2208" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M100 42 V30 C120 26 118 4 100 5 C90 6 86 14 88 20 M100 42 L16 80 H184 Z" /></svg>
            <Img n={`${n}.webp`} className="-mt-1 aspect-[1/1.35] w-full md:aspect-[1/1.6] rounded-b-xl object-cover object-top shadow-[0_24px_40px_rgba(90,50,0,.4)]" />
          </div>
        ))}
      </div>
      <p className="absolute bottom-[72px] right-6 max-w-[14ch] text-right text-[min(7cqw,44px)] font-bold leading-[1] tracking-[-0.03em]">11.35 lakh accounts met this rail.</p>
      <Hint dark off={on}>Run your hand along</Hint>
    </div>
  );
}

function Mactac() {
  const [cut, setCut] = useState<number | null>(null);
  const [box, setBox] = useState(50);
  return (
    <div className="@container absolute inset-0 cursor-pointer select-none overflow-hidden bg-[#F3E9D6] text-[#21402B]" onPointerMove={(e) => cut === null && setBox(at(e).u * 100)} onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setCut(cut === null ? Math.min(85, Math.max(15, ((e.clientX - r.left) / r.width) * 100)) : null); }}>
      <p className="f-young absolute inset-x-[4cqw] top-1/2 -translate-y-1/2 text-center text-[min(8cqw,17cqh)] leading-[1.02]">Nobody follows a ribbon.<br />People follow people.</p>
      {[0, 1].map((i) => {
        const c = cut ?? 50;
        return (
          <div key={i} className="absolute inset-0 transition-[transform,opacity] duration-[1100ms] ease-[cubic-bezier(.45,0,.3,1)]" style={{ clipPath: i ? `inset(0 0 0 ${c}%)` : `inset(0 ${100 - c}% 0 0)`, transformOrigin: i ? "104% 40%" : "-4% 40%", transform: cut === null ? "none" : `rotate(${i ? -78 : 78}deg)`, opacity: cut === null ? 1 : 0, transitionDelay: cut === null ? "0s" : "0s, .55s" }}>
            <span className="satin absolute inset-x-[-4%] top-1/2 h-[52%] -translate-y-1/2">
              <span className="f-young absolute inset-0 flex items-center justify-around whitespace-nowrap text-[clamp(30px,4.4cqw,66px)] text-[#F3E2C0]"><span>Mactac Ribbons</span><span className="hidden @2xl:block">Mactac Ribbons</span></span>
            </span>
          </div>
        );
      })}
      {cut === null && <i aria-hidden className="absolute top-[18%] h-[64%] border-l-[3px] border-dashed border-white/80" style={{ left: `${box}%` }} />}
      <Hint dark off={cut !== null}>Cut the ribbon</Hint>
    </div>
  );
}

function Heal() {
  const [d, setD] = useState<{ x: number; y: number; r: number }[]>([]);
  const n = d.length;
  return (
    <div className="@container absolute inset-0 cursor-pointer select-none overflow-hidden bg-[#0E3B2C] text-[#FFE9B8]" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setD(n >= 7 ? [] : [...d, { x: e.clientX - r.left, y: e.clientY - r.top, r: Math.random() * 360 }]); }}>
      <Img n="t-dal.webp" className="absolute left-1/2 top-[76%] w-[min(90cqw,98cqh)] max-w-none -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_30px_50px_rgba(0,0,0,.5)]" />
      <p className="f-anton absolute inset-x-6 top-6 z-10 text-center text-[min(10.4cqw,13cqh)] leading-[1.02]">{n < 3 ? <>Daal mein<br />kuch kaala hai.</> : <>Haan.<br />Black garlic.</>}</p>
      {d.map((c, i) => (
        <span key={i} className="drop absolute w-[62px]" style={{ left: c.x - 31, top: c.y - 50, rotate: `${c.r}deg` }}><Img n="t-clove.webp" className="w-full drop-shadow-[0_10px_8px_rgba(60,30,0,.6)]" /></span>
      ))}
      <Img n="t-garlic.webp" className={`absolute bottom-[5%] left-1/2 w-[min(46cqw,50cqh)] max-w-none -translate-x-1/2 transition-transform duration-700 ease-[cubic-bezier(.34,1.5,.5,1)] ${n >= 3 ? "" : "translate-y-[130%]"}`} />
      <Hint off={n > 0}>Tap to add some</Hint>
    </div>
  );
}

function Bee() {
  const [k, set] = useState(1);
  const F = [["Lychee", "#F4A9C4"], ["Sunflower", "#FFC629"], ["Tulsi", "#8CBF6A"], ["Sesame", "#D9A05B"], ["Wild forest", "#5E9C86"]];
  return (
    <div className="@container absolute inset-0 select-none overflow-hidden text-[#2E1B03] transition-colors duration-500" style={{ background: F[k][1] }}>
      <Img n="t-drip.webp" className="absolute inset-x-0 top-0 w-full max-md:w-[180%] max-md:max-w-none" />
      <p className="f-young absolute inset-x-0 top-[27%] text-center text-[min(13cqw,19cqh)] leading-none">{F[k][0]}</p>
      <div className="absolute inset-x-[2cqw] bottom-[4%] flex items-end justify-between">
        {F.map(([n], i) => (
          <button key={n} type="button" tabIndex={-1} aria-hidden onPointerEnter={() => set(i)} onClick={() => set(i)} className="w-[19cqw] cursor-pointer transition-transform duration-500 ease-[cubic-bezier(.34,1.6,.5,1)]" style={{ transform: k === i ? "translateY(-9%) scale(1.22)" : "none", zIndex: k === i ? 2 : 1 }}>
            <Img n={`t-jar${i + 1}.webp`} className="w-full" />
          </button>
        ))}
      </div>
    </div>
  );
}

function Gansky() {
  const [n, setN] = useState(0);
  const D = [["Saturday", "gansky-2"], ["Tuesday", "gansky-1"], ["Dussehra", "gansky-3"], ["Navratri", "gansky-4"]];
  return (
    <div className="@container absolute inset-0 cursor-pointer select-none overflow-hidden bg-[#1E6B4F] text-white" onClick={() => setN(n + 1)}>
      <p className="absolute inset-x-6 top-6 text-center text-[min(6.6cqw,9cqh)] font-bold leading-[1.02] tracking-tight">A reason, every week</p>
      {[2, 1, 0].map((o) => {
        const i = n + o;
        const [d, m] = D[i % 4];
        return <Day key={i} d={d} m={m} o={o} />;
      })}
      {n > 0 && <Day key={`t${n}`} d={D[(n - 1) % 4][0]} m={D[(n - 1) % 4][1]} o={0} torn />}
      <Hint off={n > 0}>Tear the page</Hint>
    </div>
  );
}
function Day({ d, m, o, torn }: { d: string; m: string; o: number; torn?: boolean }) {
  return (
    <div className={`absolute bottom-[-4%] left-1/2 w-[min(66cqw,57cqh)] origin-top bg-white shadow-[0_18px_44px_rgba(0,0,0,.35)] ${torn ? "torn z-10" : ""}`} style={{ transform: torn ? undefined : `translateX(-50%) translateY(${-o * 10}px) scale(${1 - o * 0.035})` }}>
      <p className="f-anton bg-[#E8412C] py-1.5 text-center text-[clamp(30px,8.6cqw,54px)] leading-[1.15]">{d}</p>
      <Img n={`${m}.webp`} className="aspect-[1/1.12] w-full object-cover object-top" />
    </div>
  );
}

const SHOUT: [string, number, number, number, string][] = [
  ["SALE!!!", 6, 8, -8, "#FF2B2B"], ["FLAT 50% OFF", 40, 4, 5, "#FFE600"], ["BUY NOW", 72, 14, -6, "#00C2FF"], ["HURRY", 20, 34, 9, "#FFE600"], ["ONLY 2 LEFT!", 52, 30, -5, "#FF2B2B"],
  ["FREE FREE FREE", 2, 58, 6, "#00D26A"], ["LAST DAY", 38, 56, -9, "#FF7A00"], ["CLICK HERE", 66, 52, 7, "#FF2BD0"], ["BEST PRICE", 24, 78, -4, "#00C2FF"], ["WOW DEAL", 62, 76, 8, "#FFE600"],
];
function Dua() {
  const [gone, set] = useState<number[]>([]);
  const done = gone.length === SHOUT.length;
  return (
    <div className="absolute inset-0 select-none overflow-hidden bg-[#F1E6DA] text-white">
      <Img n="labeldua-home.webp" className="absolute inset-0 h-full w-full object-cover object-[50%_20%]" />
      <p className={`f-serif absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-6 pb-6 pt-32 text-[min(11cqw,64px)] leading-[0.96] transition-opacity duration-1000 ${done ? "" : "opacity-0"}`}>Luxury is what you leave out.</p>
      {SHOUT.map(([t, x, y, r, c], i) => (
        <span
          key={t}
          onPointerEnter={() => set((g) => (g.includes(i) ? g : [...g, i]))}
          onPointerDown={() => set((g) => (g.includes(i) ? g : [...g, i]))}
          className="f-anton absolute z-10 cursor-pointer whitespace-nowrap rounded-md px-4 py-1.5 text-[min(6cqw,42px)] leading-[1.15] text-black shadow-[0_8px_18px_rgba(0,0,0,.35)] transition-[transform,opacity] duration-700 ease-in"
          style={{ left: `${x}%`, top: `${y}%`, background: c, transform: gone.includes(i) ? `translateY(620px) rotate(${r * 9}deg)` : `rotate(${r}deg)`, opacity: gone.includes(i) ? 0 : 1 }}
        >
          {t}
        </span>
      ))}
      <Hint off={gone.length > 0}>Remove what isn’t needed</Hint>
    </div>
  );
}

/** A real store recording that plays under the hand: left is the top of the page, right is the end. */
function Store({ v, bg, fg, children, tilt = 8}: { v: string; bg: string; fg: string; children: ReactNode; tilt?: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, set] = useState(false);
  const [box, seen] = useSeen<HTMLDivElement>(0.2);
  const want = useRef(0);
  const [film, setFilm] = useState<string>();
  // Loaded whole, so jumping back and forth works on any server.
  useEffect(() => {
    if (!seen) return;
    let url = "";
    let live = true;
    fetch(A(`t-${v}.mp4`))
      .then((q) => q.blob())
      .then((b) => {
        if (!live) return;
        url = URL.createObjectURL(b);
        setFilm(url);
      })
      .catch(() => {});
    return () => {
      live = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [seen, v]);
  const go = (u: number) => {
    const el = ref.current;
    if (!el || !el.duration) return;
    want.current = Math.min(0.99, Math.max(0, u)) * el.duration;
    if (!el.seeking) el.currentTime = want.current;
  };
  return (
    <div ref={box} className="@container absolute inset-0 touch-pan-y select-none overflow-hidden" style={{ background: bg, color: fg }} onPointerMove={(e) => { set(true); go(at(e).u); }}>
      <div className="absolute inset-x-6 top-6 ">{children}</div>
      <div className={`absolute bottom-[-3%] [perspective:1400px] inset-x-[4cqw]`}>
        <div className="overflow-hidden rounded-t-xl bg-white shadow-[0_-10px_70px_rgba(0,0,0,.4)] transition-transform duration-700 ease-out" style={{ transform: on ? "none" : `rotateX(${tilt}deg) translateY(4%)`, transformOrigin: "50% 100%" }}>
          <div className="flex h-7 items-center gap-1.5 bg-[#e9e9ec] px-3"><i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" /></div>
          <video ref={ref} src={film} poster={A(`${v}.webp`)} muted playsInline preload="auto" className="aspect-[1064/446] w-full object-cover object-top max-md:aspect-[1.7]" onSeeked={(e) => { if (Math.abs(e.currentTarget.currentTime - want.current) > 0.12) e.currentTarget.currentTime = want.current; }} />
        </div>
      </div>
      <Hint dark off={on}>Slide to scroll the store</Hint>
    </div>
  );
}

function Paan() {
  const [f, set] = useState(false);
  return (
    <div className="@container absolute inset-0 cursor-pointer select-none bg-[#D8E84A] text-[#0B3D1C]" onPointerEnter={(e) => e.pointerType === "mouse" && set(true)} onPointerLeave={(e) => e.pointerType === "mouse" && set(false)} onClick={(e) => byFinger(e) && set((o) => !o)}>
      <p className="f-titan absolute inset-x-6 top-6 text-center text-[min(9cqw,12cqh)] leading-[0.98]">{f ? "Paan, for a date." : "1993. In the papers."}</p>
      <div className="absolute bottom-[5%] left-1/2 h-[68%] -translate-x-1/2 [aspect-ratio:560/648] [perspective:1200px]">
        <div className="relative h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(.5,0,.2,1)] [transform-style:preserve-3d]" style={{ transform: f ? "rotateY(180deg)" : "rotate(-3deg)" }}>
          <Img n="paan-1.webp" className="absolute inset-0 h-full w-full rounded-lg object-cover shadow-2xl [backface-visibility:hidden]" />
          <Img n="paan-2.webp" className="absolute inset-0 h-full w-full rounded-lg object-cover shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]" />
        </div>
      </div>
      <Hint dark off={f}>Turn it over</Hint>
    </div>
  );
}

function Caras() {
  const [d, set] = useState(24);
  const [on, setOn] = useState(false);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#3A1B5C] text-[#F1E6FF]" onPointerMove={(e) => { setOn(true); set(Math.max(1, Math.min(90, Math.round(at(e).u * 96)))); }}>
      <Img n="caras-shelf.webp" className="absolute inset-0 h-full w-full object-cover object-[60%_50%] " />
      <div className="absolute inset-0 bg-gradient-to-b from-[#3A1B5C] from-10% via-[#3A1B5C]/25 via-45% to-[#3A1B5C]/90" />
      <p className="f-young absolute inset-x-6 top-6 text-[min(13cqw,17cqh)] leading-[0.95]">{d >= 90 ? "3x back on ads" : `Day ${d}`}</p>
      <div className="absolute inset-x-6 bottom-[78px] grid grid-cols-[repeat(15,1fr)] gap-[1.1cqw]">
        {Array.from({ length: 90 }, (_, i) => <i key={i} className="aspect-square rounded-full transition-colors duration-200" style={{ background: i < d ? "#D9BCFF" : "rgba(255,255,255,.2)" }} />)}
      </div>
      <Hint off={on}>Count to 90 days</Hint>
    </div>
  );
}

function Aruha() {
  const [u, set] = useState(0.5);
  const [on, setOn] = useState(false);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#24402F] text-white" onPointerMove={(e) => { setOn(true); set(at(e).u); }}>
      <Img n="aruha-shelf.webp" className="absolute inset-0 h-full w-full object-cover object-[40%_50%]" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 0 0 ${u * 100}%)` }}>
        <Img n="aruha-shelf.webp" className="absolute inset-0 h-full w-full scale-105 object-cover object-[40%_50%] blur-[5px] brightness-75 grayscale" />
        <p className="absolute right-6 top-6 rounded-full bg-black px-5 py-3 text-xl font-bold leading-none">WordPress</p>
      </div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - u * 100}% 0 0)` }}><p className="absolute left-6 top-6 rounded-full bg-white px-5 py-3 text-xl font-bold leading-none text-[#1d2f16]">Shopify</p></div>
      <i className="absolute inset-y-0 w-1 bg-white" style={{ left: `${u * 100}%` }} />
      <p className="f-anton absolute inset-x-6 bottom-[80px] text-[min(16cqw,22cqh)] leading-[0.95] [text-shadow:0_2px_30px_rgba(0,0,0,.6)]">₹10L+ a month</p>
      <Hint off={on}>Help them move in</Hint>
    </div>
  );
}


function Lure() {
  const [p, set] = useState({ u: 0.5, v: 0.42 });
  const [on, setOn] = useState(false);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#0d0604] text-[#F6E3CE]" onPointerMove={(e) => { const q = at(e); setOn(true); set({ u: q.u, v: q.v }); }}>
      <Img n="t-lure-1.webp" className="absolute inset-0 h-full w-full object-cover object-[52%_100%] brightness-[.2] saturate-[.6]" />
      <div className="absolute inset-0" style={{ ["--lx" as string]: `${p.u * 100}%`, ["--ly" as string]: `${p.v * 100}%`, WebkitMaskImage: "radial-gradient(ellipse 34cqw 46cqh at var(--lx) calc(var(--ly) + 14cqh), #000 25%, transparent)", maskImage: "radial-gradient(ellipse 34cqw 46cqh at var(--lx) calc(var(--ly) + 14cqh), #000 25%, transparent)" }}>
        <Img n="t-lure-1.webp" className="absolute inset-0 h-full w-full object-cover object-[52%_100%] brightness-110" />
      </div>
      <p className="f-serif absolute inset-x-6 top-6 text-[min(12.5cqw,13cqh)] leading-[0.98]">Art needs<br />the right light.</p>
      <Hint off={on}>Move the light</Hint>
    </div>
  );
}

const ROOMS = ["Bohemian", "Minimal", "Traditional", "Modern"];
function Carpet() {
  const [i, set] = useState(0);
  const [on, setOn] = useState(false);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#3a1a12] text-white" onPointerMove={(e) => { setOn(true); set(Math.max(0, Math.min(3, Math.floor(at(e).u * 4)))); }}>
      {ROOMS.map((r, n) => <Img key={r} n={`t-room-${n + 1}.webp`} className={`absolute inset-0 h-full w-full object-cover object-bottom transition-[clip-path] duration-700 ease-[cubic-bezier(.6,0,.2,1)] ${n <= i ? "[clip-path:inset(0)]" : "[clip-path:inset(0_0_0_100%)]"}`} />)}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/25 via-40% to-transparent" />
      <p className="f-young absolute inset-x-6 top-6 text-[min(12cqw,13cqh)] leading-[1]">Start with<br />the room.</p>
      <p className="absolute right-6 top-[calc(24px+min(26cqw,29cqh))] rounded-full bg-white px-4 py-2 text-lg font-bold leading-none text-black">{ROOMS[i]}</p>
      <Hint off={on}>Slide through the rooms</Hint>
    </div>
  );
}

function Starveda() {
  const [o, set] = useState(false);
  const [top, setTop] = useState(1);
  return (
    <div className="@container absolute inset-0 select-none overflow-hidden bg-[#E9DDF6] text-[#2A1460]" onPointerEnter={(e) => e.pointerType === "mouse" && set(true)} onPointerLeave={(e) => e.pointerType === "mouse" && set(false)} onClick={(e) => byFinger(e) && set((q) => !q)}>
      <p className="f-anton absolute inset-x-6 top-6 text-[min(13.5cqw,14cqh)] uppercase leading-[1]">Shop by need,<br />not by name</p>
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          onPointerEnter={() => setTop(n - 1)}
          className="absolute bottom-[-4%] left-1/2 block h-[62%] origin-bottom overflow-hidden rounded-xl shadow-[0_18px_40px_rgba(42,20,96,.35)] transition-transform duration-500 ease-[cubic-bezier(.2,.9,.3,1.2)] [aspect-ratio:478/670]"
          style={{ zIndex: top === n - 1 ? 5 : n, transform: `translateX(-50%) translateX(${(n - 2) * (o ? 24 : 5)}cqw) translateY(${top === n - 1 && o ? -5 : 0}%) rotate(${(n - 2) * (o ? 9 : 4)}deg)` }}
        >
          <Img n={`starveda-${n}.webp`} className="h-full w-full object-cover" />
        </span>
      ))}
      <Hint dark off={o}>Spread the shelf</Hint>
    </div>
  );
}

const LABEL = [["Fish oil", "2000 mg"], ["EPA", "720 mg"], ["DHA", "480 mg"], ["Peppermint oil", "10 mg"], ["Vitamin E", "10 mg"]];
function Nutri() {
  const [o, set] = useState(false);
  return (
    <div className="@container absolute inset-0 cursor-pointer select-none overflow-hidden bg-[#16382C] text-[#EFF5E4]" onPointerEnter={(e) => e.pointerType === "mouse" && set(true)} onPointerLeave={(e) => e.pointerType === "mouse" && set(false)} onClick={(e) => byFinger(e) && set((q) => !q)}>
      <p className="f-young absolute inset-x-6 top-6 z-10 text-[min(11.5cqw,12cqh)] leading-[1]">Read the label.<br />All of it.</p>
      <Img n="t-omega.webp" className="absolute bottom-[3%] left-1/2 h-[66%] max-w-none transition-transform duration-700 ease-[cubic-bezier(.5,0,.2,1)] [mask-image:radial-gradient(ellipse_50%_54%,#000_72%,transparent)]" style={{ transform: o ? "translateX(-84%) scale(.9)" : "translateX(-50%)" }} />
      <div className="absolute bottom-[96px] right-6 w-[46cqw]">
        {LABEL.map(([a, b], i) => (
          <p key={a} className="flex items-baseline justify-between gap-3 border-t border-white/35 py-[1.7cqh] text-[min(4cqw,20px)] leading-tight transition-[opacity,transform] duration-500" style={{ opacity: o ? 1 : 0, transform: o ? "none" : "translateX(40px)", transitionDelay: `${o ? 150 + i * 80 : 0}ms` }}>
            <span>{a}</span><b className="whitespace-nowrap">{b}</b>
          </p>
        ))}
      </div>
      <Hint off={o}>Open the label</Hint>
    </div>
  );
}

function AuraTea() {
  const [t, set] = useState(0.42);
  const [on, setOn] = useState(false);
  const m = Math.round(t * 5);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#1F3B2C] text-white" onPointerMove={(e) => { setOn(true); set(Math.max(0, Math.min(1, at(e).u * 1.1 - 0.05))); }}>
      <Img n="t-tea.webp" className="absolute inset-0 h-full w-full object-cover object-[35%_100%]" style={{ filter: `grayscale(${1 - t}) sepia(${(1 - t) * 0.35}) brightness(${0.8 + t * 0.2})` }} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/15 via-45% to-black/30" />
      <p className="f-serif absolute inset-x-6 top-6 text-[min(14cqw,15cqh)] leading-[0.96]">{m === 0 ? "Just poured." : m >= 5 ? "Calm, brewed." : `${m} ${m === 1 ? "minute" : "minutes"} in.`}</p>
      <Hint off={on}>Slide to let it steep</Hint>
    </div>
  );
}

const POINTS = ["0", "15", "30", "40", "Game."];
function Tapout() {
  const [n, set] = useState(0);
  const [p, setP] = useState({ x: 50, y: 58 });
  return (
    <div className="@container absolute inset-0 cursor-pointer select-none overflow-hidden bg-[#B7442E] text-white" onPointerDown={(e) => { const q = at(e); setP({ x: q.u * 100, y: q.v * 100 }); set((k) => (k + 1) % POINTS.length); }}>
      <svg viewBox="0 0 100 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" stroke="#fff" strokeOpacity=".85" aria-hidden>
        <path d="M8 34H92V114H8ZM50 34V114M8 58H92M8 90H92" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        <path d="M0 74H100" stroke="#1b0d09" strokeOpacity=".85" strokeWidth="9" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="f-anton absolute left-6 top-6 text-[min(23cqw,21cqh)] leading-[0.95]">{POINTS[n]}</p>
      <p className="absolute right-6 top-7 max-w-[9ch] text-right text-[min(5.4cqw,26px)] font-bold leading-[1.1]">{n === 4 ? "Now book the court." : "Padel at core."}</p>
      <span className="pointer-events-none absolute transition-[left,top] duration-[420ms] ease-out" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
        <i key={n} className="padel block h-14 w-14 rounded-full" />
      </span>
      <Hint dark off={n > 0}>Tap to play a point</Hint>
    </div>
  );
}

const GEMS = ["On the wrist", "At the neck", "By the ear"];
function Preyas() {
  const [i, set] = useState(1);
  const [on, setOn] = useState(false);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#8E2946] text-white" onPointerMove={(e) => { setOn(true); set(Math.max(0, Math.min(2, Math.floor(at(e).u * 3)))); }}>
      <div className="absolute inset-0 flex">
        {GEMS.map((g, n) => (
          <span key={g} className="relative h-full overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(.5,0,.2,1)]" style={{ flex: `${n === i ? 9 : 1} 1 0%` }}>
            <Img n={`t-gem-${n + 1}.webp`} className={`absolute inset-0 h-full w-full object-cover ${["object-[70%_50%]", "object-[56%_50%]", "object-[66%_50%]"][n]}`} />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#3b0d1b]/85 via-[#3b0d1b]/10 via-45% to-transparent" />
      <p className="f-serif absolute inset-x-6 top-6 text-[min(14cqw,14cqh)] leading-[0.96]">One stone.<br />{GEMS[i]}.</p>
      <Hint off={on}>Try it on</Hint>
    </div>
  );
}

const CELLS = ["Stock", "Bill", "Qty", "Sale", "142", "#REF!", "38", "1,204", "—", "77", "#N/A", "560", "12", "??", "905", "#REF!", "31", "check", "66", "#VALUE!", "old", "18", "7", "2,310", "#N/A", "54", "??", "89"];
function Inext() {
  const [u, set] = useState(0.66);
  const [on, setOn] = useState(false);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#0F6DB2]" onPointerMove={(e) => { setOn(true); set(at(e).u); }}>
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#2a93d6,#07446f)] text-white">
        <p className="absolute left-6 top-6 text-[min(11.5cqw,13cqh)] font-bold leading-[1] tracking-[-0.04em]">One screen.<br />Whole business.</p>
        <Img n="inext-board.webp" className="absolute bottom-[90px] left-6 h-[48%] max-w-none rounded-lg object-cover object-left-top shadow-2xl" />
      </div>
      <div className="absolute inset-0 bg-white text-[#1a1a1a]" style={{ clipPath: `inset(0 0 0 ${u * 100}%)` }}>
        <div className="grid h-full grid-cols-4 grid-rows-7 text-[min(4.2cqw,19px)]">
          {CELLS.map((c, k) => <span key={k} className={`flex items-center justify-end border-b border-r border-[#c9d1d8] px-2 ${k < 4 ? "bg-[#e6efe9] font-bold" : ""} ${/[#?]/.test(c) ? "bg-[#ffd9d6] font-bold text-[#a3120a]" : ""}`}>{c}</span>)}
        </div>
      </div>
      <i className="absolute inset-y-0 w-1 bg-[#F6B21A]" style={{ left: `${u * 100}%` }} />
      <Hint dark off={on}>Push the spreadsheet away</Hint>
    </div>
  );
}


const BUILD = ["homeera-day", "homeera-day15", "homeera-open"];
function HomeEra() {
  const [i, set] = useState(0);
  const [on, setOn] = useState(false);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#1C1410] text-white" onPointerMove={(e) => { setOn(true); set(Math.max(0, Math.min(2, Math.floor(at(e).u * 3)))); }}>
      <div className="absolute bottom-[-6%] left-1/2 h-[74%] -translate-x-1/2 overflow-hidden rounded-[22px] shadow-[0_20px_60px_rgba(0,0,0,.6)] ring-4 ring-white/15 [aspect-ratio:378/674]">
        {BUILD.map((b, n) => <Img key={b} n={`${b}.webp`} className={`absolute inset-0 h-full w-full object-cover transition-[clip-path] duration-700 ease-[cubic-bezier(.6,0,.2,1)] ${n <= i ? "[clip-path:inset(0)]" : "[clip-path:inset(100%_0_0_0)]"}`} />)}
      </div>
      <p className="f-serif absolute inset-x-6 top-6 text-[min(12.5cqw,12.5cqh)] leading-[0.98]">{i === 2 ? <>And then,<br />the doors open.</> : <>Don’t wait for<br />opening day.</>}</p>
      <Hint off={on}>Slide to build it</Hint>
    </div>
  );
}

const BOOKS = ["Shani", "Durga", "Krishna", "Ganesh", "Shiv", "Lakshmi"];
function Folktales() {
  const [i, set] = useState(2);
  const [on, setOn] = useState(false);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#F0DDBB] text-[#5E1224]" onPointerMove={(e) => { setOn(true); set(Math.max(0, Math.min(5, Math.floor(at(e).u * 6)))); }}>
      <p className="f-young absolute inset-x-6 top-6 text-[min(11cqw,12cqh)] leading-[1]">Pull a story<br />off the shelf.</p>
      {BOOKS.map((b, n) => (
        <Img key={b} n={`t-book-${n + 1}.webp`} className="absolute bottom-0 h-[58%] w-[38cqw] rounded-t-sm object-cover object-top shadow-[-10px_0_24px_rgba(60,20,0,.35)] transition-transform duration-500 ease-[cubic-bezier(.2,.9,.3,1.15)]" style={{ left: `${2 + n * 11.6}cqw`, zIndex: n === i ? 10 : 6 - Math.abs(n - i), transform: n === i ? "translateY(-8%) scale(1.04)" : "none" }} />
      ))}
      <Hint dark off={on}>Slide along the shelf</Hint>
    </div>
  );
}

const HOURS = [["Morning puja", "Rose"], ["Meditation", "Sandal"], ["Evening aarti", "Jasmine"], ["A quiet room", "Tuberose"]];
function Kirandeep() {
  const [i, set] = useState(0);
  const [on, setOn] = useState(false);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#7A1420] text-white" onPointerMove={(e) => { setOn(true); set(Math.max(0, Math.min(3, Math.floor(at(e).u * 4)))); }}>
      {HOURS.map(([h], n) => <Img key={h} n={`t-agar-${n + 1}.webp`} className={`absolute inset-x-0 bottom-0 h-[72%] w-full object-cover object-[50%_38%] transition-opacity duration-500 [mask-image:linear-gradient(transparent,#000_16%)] ${n === i ? "" : "opacity-0"}`} />)}
      <p className="f-serif absolute inset-x-6 top-6 text-[min(13cqw,13cqh)] leading-[0.98]">{HOURS[i][0]}.<br />{HOURS[i][1]}.</p>
      <Hint off={on}>Slide through the day</Hint>
    </div>
  );
}

const WINNERS = ["Best Salesperson", "Class Topper", "Player of the Match", "Your Name Here"];
function Jiya() {
  const [n, set] = useState(0);
  return (
    <div className="absolute inset-0 cursor-pointer select-none overflow-hidden bg-[#D9CBB2] text-[#1B140A]" onClick={() => set((k) => k + 1)}>
      <div className="@container absolute bottom-0 right-0 aspect-square h-[max(100cqh,100cqw)] w-[max(100cqh,100cqw)]">
        <Img n="t-trophy.webp" className="absolute inset-0 h-full w-full" />
        <p key={n} className="splat absolute left-[55.5%] top-[64%] flex h-[18%] w-[27.5%] items-center justify-center text-center font-serif text-[3.7cqw] font-bold leading-[1.15] text-[#F0C75E]">{WINNERS[n % WINNERS.length]}</p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-[#E6DAC4] from-35% to-transparent" />
      <p className="f-anton absolute inset-x-6 top-6 text-[min(17cqw,15cqh)] uppercase leading-[1]">And the<br />winner is</p>
      <Hint dark off={n > 0}>Tap to engrave</Hint>
    </div>
  );
}

function Windsor() {
  const [p, set] = useState({ u: 0.5, x: 0, y: 0 });
  const [on, setOn] = useState(false);
  return (
    <div className="@container absolute inset-0 touch-pan-y select-none overflow-hidden bg-[#DEDEDC] text-[#16210A]" onPointerMove={(e) => { const q = at(e); setOn(true); set({ u: Math.max(0, Math.min(1, q.u)), x: q.x, y: q.y }); }}>
      <p className="f-titan absolute inset-x-6 top-6 text-[min(10.5cqw,11.5cqh)] leading-[1]">One treat.<br />Seven friends.</p>
      <div className="absolute bottom-[3%] left-1/2 h-[66%] transition-transform duration-500 ease-out [aspect-ratio:1532/650]" style={{ transform: `translateX(-50%) translateX(calc((50% - 50cqw) * ${1 - p.u * 2}))` }}>
        <Img n="t-dogs.webp" className="h-full w-full max-w-none" />
      </div>
      <svg viewBox="0 0 120 60" className={`pointer-events-none absolute left-0 top-0 z-10 h-12 w-24 drop-shadow-[0_8px_8px_rgba(0,0,0,.3)] transition-opacity ${on ? "" : "opacity-0"}`} style={{ transform: `translate(${p.x - 48}px, ${p.y - 60}px) rotate(-18deg)` }} aria-hidden>
        <path d="M28 20a13 13 0 1 0-15 10 13 13 0 1 0 15 10h64a13 13 0 1 0 15-10 13 13 0 1 0-15-10z" fill="#E9A34B" stroke="#A9651B" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <Hint dark off={on}>Slide the treat</Hint>
    </div>
  );
}


export const covers: Record<string, { el: ReactNode }> = {
  "ronnies-garage": { el: <Ronnie /> },
  "titan-eye": { el: <Titan /> },
  tokii: { el: <Tokii /> },
  gabru: { el: <Gabru /> },
  "sweet-n-savoury": { el: <Cake /> },
  jeveleir: { el: <Jeveleir /> },
  raymond: { el: <Raymond /> },
  "sethi-watch": { el: <Sethi /> },
  "seat-armour": { el: <Seat /> },
  pushpanjali: { el: <Coins /> },
  mactac: { el: <Mactac /> },
  "sita-ram": { el: <SitaRam /> },
  "family-cottage": { el: <Cottage /> },
  "label-dua": { el: <Dua /> },
  "heal-foods": { el: <Heal /> },
  nooranshi: { el: <Nooranshi /> },
  "bharat-bee": { el: <Bee /> },
  "mamta-saree": { el: <Store v="mamta-v1" bg="linear-gradient(#7d0f2b,#3d0514)" fg="#F6D79A"><p className="f-serif text-[min(7.1cqw,11cqh)] leading-[1.06]">A phone has no pallu to feel.<br />So the store lets you pull.</p></Store> },
  aure: { el: <Aure /> },
  "cafe-gansky": { el: <Gansky /> },
  teevoque: { el: <Store v="teevoque-v2" bg="#FF5B1F" fg="#120400"><p className={"f-anton text-[min(12cqw,17cqh)] leading-[0.98]"}>Colours are photos, not dots.</p></Store> },
  "bear-minimum": { el: <Store v="bear-v2" bg="#E9EBEE" fg="#111"><p className={"text-[min(11.5cqw,16cqh)] font-light leading-[0.96] tracking-[-0.06em]"}>The shirt does the talking.</p></Store> },
  "national-paan": { el: <Paan /> },
  "tint-tales": { el: <Store v="tint-v2" bg="linear-gradient(120deg,#f3d9a4,#c98f3f)" fg="#3B2413"><p className={"f-young text-[min(8.8cqw,13cqh)] leading-[1.02]"}>Don’t browse.<br />Build your own ritual.</p></Store> },
  aruha: { el: <Aruha /> },
  caras: { el: <Caras /> },
  lure: { el: <Lure /> },
  "carpet-live": { el: <Carpet /> },
  starveda: { el: <Starveda /> },
  "nutri-haul": { el: <Nutri /> },
  "aura-tisana": { el: <AuraTea /> },
  tapout: { el: <Tapout /> },
  preyas: { el: <Preyas /> },
  inexterp: { el: <Inext /> },
  "home-era": { el: <HomeEra /> },
  folktales: { el: <Folktales /> },
  kirandeep: { el: <Kirandeep /> },
  "jiya-jr": { el: <Jiya /> },
  windsor: { el: <Windsor /> },
};
/** The order on the wall. The first eight show before "Show all" is pressed. */
export const coverOrder = [
  "ronnies-garage",
  "titan-eye",
  "gabru",
  "raymond",
  "tokii",
  "lure",
  "sethi-watch",
  "home-era",
  "label-dua",
  "carpet-live",
  "tapout",
  "seat-armour",
  "windsor",
  "jeveleir",
  "nutri-haul",
  "preyas",
  "sita-ram",
  "kirandeep",
  "family-cottage",
  "pushpanjali",
  "aura-tisana",
  "inexterp",
  "heal-foods",
  "folktales",
  "nooranshi",
  "mamta-saree",
  "bharat-bee",
  "jiya-jr",
  "mactac",
  "starveda",
  "sweet-n-savoury",
  "aure",
  "cafe-gansky",
  "teevoque",
  "bear-minimum",
  "national-paan",
  "tint-tales",
  "aruha",
  "caras",
];
