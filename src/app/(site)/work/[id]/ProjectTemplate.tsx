"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { findWork } from "@/lib/work-new";
import { media, type MediaKey } from "@/lib/work-media";
import { covers, coverOrder } from "../covers";
import { coverFonts } from "../fonts";
import "../work.css";
import "./case.css";

type Pair = { title?: string | null; desc?: string | null };
interface Picture extends Pair { url?: string | null; w?: number | null; h?: number | null; file?: string | null }
interface Paint { background?: string | null; foreground?: string | null }

/** Everything here is typed at /studio. Any part that is empty there is left out of the page. */
export interface Project {
  slug?: string | null;
  brand: string;
  desc?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  services?: string[] | null;
  heroPreTitle?: string | null;
  heroHighlight?: string | null;
  heroPostTitle?: string | null;
  description?: string | null;
  bannerImage?: string | null;
  bannerFile?: string | null;
  coverImage?: string | null;
  paint?: Paint | null;
  ownCover?: boolean | null;
  cardMetrics?: { value?: string | null; label?: string | null }[] | null;
  stats?: { stat?: string | null; label?: string | null }[] | null;
  challenges?: Pair[] | null;
  strategies?: Pair[] | null;
  outcomes?: Pair[] | null;
  learnings?: Pair[] | null;
  images?: Picture[] | null;
  videoUrl?: string | null;
  quote?: string | null;
}
export interface Neighbour { slug: string; brand: string; desc?: string | null; coverImage?: string | null; paint?: Paint | null; ownCover?: boolean | null }

const wrap = "mx-auto w-full max-w-[1500px] px-4 md:px-8";
const h2 = "text-[38px] font-bold leading-[1.03] tracking-[-0.035em] text-balance md:text-[64px]";

/** The brand's own colours and hand-made cover, or the ones Sanity reads from its cover picture. */
function look(p: { slug?: string | null; brand: string; paint?: Paint | null }) {
  const w = findWork(p.slug, p.brand);
  return { id: w?.id, bg: w?.bg ?? p.paint?.background ?? "#0F1B33", fg: w?.fg ?? p.paint?.foreground ?? "#FFFFFF" };
}

function Cover({ p, sizes }: { p: Neighbour | Project; sizes: string }) {
  const { id } = look(p);
  if (id && covers[id] && !p.ownCover) return covers[id].el;
  if (p.coverImage) return <Image src={p.coverImage} alt="" fill sizes={sizes} className="object-cover" />;
  return <span className="absolute inset-0 grid place-items-center p-8 text-center text-5xl font-bold">{p.brand}</span>;
}

/** A store recording plays by itself while it is on screen. */
function Recording({ name, label }: { name: MediaKey; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [w, h] = media[name];
  return <video ref={ref} src={`/work-media/${name}.mp4`} poster={`/work-media/${name}.webp`} width={w} height={h} muted loop playsInline preload="none" aria-label={label} className="block h-auto w-full" />;
}

function Shot({ img, brand, sizes, framed }: { img: Picture; brand: string; sizes: string; framed: boolean }) {
  const name = img.file?.replace(/\.\w+$/, "") ?? "";
  const alt = `${brand}: ${img.title || "work by Go Digital"}`;
  const isFilm = /-v\d$/.test(name) && name in media;
  return (
    <figure>
      <div className="overflow-hidden rounded-[14px] bg-white md:rounded-[20px]">
        {framed && (
          <div aria-hidden className="flex h-8 items-center gap-1.5 bg-[#e6e7ea] px-3.5 md:h-10 md:gap-2 md:px-5">
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} className="h-2.5 w-2.5 rounded-full md:h-3 md:w-3" style={{ background: c }} />)}
          </div>
        )}
        {isFilm ? <Recording name={name as MediaKey} label={alt} /> : <Image src={img.url!} alt={alt} width={img.w ?? 1200} height={img.h ?? 1200} sizes={sizes} className="block h-auto w-full" />}
      </div>
      {(img.title || img.desc) && (
        <figcaption className="pt-3 text-[16px] leading-snug">
          {img.title && <span className="font-bold">{img.title}</span>}
          {img.desc && <span className="block text-gray-300">{img.desc}</span>}
        </figcaption>
      )}
    </figure>
  );
}

const ratio = (i: Picture) => (i.w ?? 1) / (i.h ?? 1);

/** Wide pictures lead, one large then two by two. Upright ones share a row at one height, whatever their shape. */
function Gallery({ images, brand }: { images: Picture[]; brand: string }) {
  const wide = images.filter((i) => ratio(i) > 1.45);
  const tall = images.filter((i) => ratio(i) <= 1.45);
  const rows: Picture[][] = [];
  const per = tall.length === 5 || tall.length === 6 ? 3 : 4;
  for (let i = 0; i < tall.length; i += per) rows.push(tall.slice(i, i + per));
  return (
    <div className="space-y-10 md:space-y-14">
      {wide.length > 0 && (
        <div className="grid items-start gap-x-6 gap-y-10 md:grid-cols-2 md:gap-y-14">
          {wide.map((img, i) => (
            <div key={img.url} className={i === 0 || (i === wide.length - 1 && wide.length % 2 === 0) ? "md:col-span-2" : ""}>
              <Shot img={img} brand={brand} framed={/-(v\d|page|home|store|ceramic|ppf)\b/.test(img.file ?? "")} sizes={i === 0 ? "(min-width: 1500px) 1436px, 100vw" : "(min-width: 768px) 50vw, 100vw"} />
            </div>
          ))}
        </div>
      )}
      {rows.map((row) => (
        <div key={row[0].url} className="tall-row" style={{ maxWidth: Math.round(row.reduce((n, i) => n + ratio(i), 0) * 660) + (row.length - 1) * 24 }}>
          {row.map((img) => (
            <div key={img.url} style={{ "--r": ratio(img) } as React.CSSProperties}>
              <Shot img={img} brand={brand} framed={false} sizes="(min-width: 768px) 40vw, 50vw" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Film({ url, brand }: { url: string; brand: string }) {
  const [on, set] = useState(false);
  const id = url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{6,})/)?.[1];
  if (!id) return null;
  const upright = url.includes("/shorts/");
  return (
    <div className={`relative mt-10 overflow-hidden rounded-[20px] bg-black md:mt-14 ${upright ? "aspect-[9/16] max-w-[400px]" : "aspect-video"}`}>
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={`${brand} video`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full" />
      ) : (
        <button type="button" onClick={() => set(true)} aria-label={`Play the ${brand} video`} className="group absolute inset-0 cursor-pointer focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-[#6495ED]">
          <Image src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 768px) 900px, 100vw" className={`object-cover ${upright ? "scale-[1.35]" : ""}`} />
          <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-black transition-transform group-hover:scale-110"><Play className="h-8 w-8 fill-current" /></span>
        </button>
      )}
    </div>
  );
}

function Rows({ items, line }: { items: Pair[]; line: string }) {
  return (
    <table className="w-full border-collapse text-left">
      <tbody>
        {items.map((x) => (
          <tr key={x.title} className={`block border-t py-5 md:table-row md:py-0 ${line}`}>
            <th scope="row" className="block pb-1.5 align-baseline text-[21px] font-bold leading-tight tracking-tight md:table-cell md:w-[40%] md:py-7 md:pr-10 md:text-[26px]">{x.title}</th>
            <td className="block align-baseline text-[17px] leading-relaxed md:table-cell md:py-7 md:text-[19px]"><div className="max-w-[56ch]">{x.desc}</div></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** How light a #rrggbb colour is, 0 to 1. */
const light = (c: string) => {
  const n = parseInt(c.slice(1, 7), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};

/** A problem in large type. It gets crossed out as it is scrolled past, because the next section is how it was solved. */
function Obstacle({ item, ink }: { item: Pair; ink: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const [gone, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => set(e.isIntersecting || e.boundingClientRect.top < 0), { rootMargin: "0px 0px -48% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <li ref={ref} className="border-t border-white/25 py-7 md:py-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-center lg:gap-14">
      <h3 className="text-[31px] font-bold leading-[1.12] tracking-[-0.035em] md:text-[52px] xl:text-[60px]"><span className={`strike ${gone ? "is-gone" : ""}`} style={{ "--ink": ink } as React.CSSProperties}>{item.title}</span></h3>
      <p className="mt-3 text-[17px] leading-relaxed text-gray-200 md:text-[19px] lg:mt-0">{item.desc}</p>
    </li>
  );
}

const some = <T,>(a?: T[] | null) => (a && a.length ? a : null);

export default function ProjectTemplate({ project: p, all = [] }: { project: Project; all?: Neighbour[] }) {
  const { bg, fg } = look(p);
  const ink = light(bg) > light(fg) ? bg : fg;

  // The next brand, in the same order as the wall on /work.
  const place = (n: Neighbour) => coverOrder.indexOf(findWork(n.slug, n.brand)?.id ?? "");
  const wall = [...all].sort((a, b) => place(a) - place(b));
  const here = wall.findIndex((n) => n.slug === p.slug);
  const next = wall.length > 1 ? wall[(here + 1) % wall.length] : null;
  const nextLook = next && look(next);

  // Banners made only from the pictures below would show them twice, so just the brand's own ones are used.
  const ownBanner = p.bannerImage && !/-banner\.webp$/.test(p.bannerFile ?? "") ? p.bannerImage : null;
  const pictures = (p.images ?? []).filter((i) => i.url);
  // Upright pictures fill a card better than a wide screenshot, so they go first.
  const scenes = [...pictures].sort((a, b) => Number(ratio(a) > 1.45) - Number(ratio(b) > 1.45));
  const facts = (p.cardMetrics ?? []).filter((m) => m.value);

  return (
    <main className={`case work-type ${coverFonts} bg-[#0A0A0A] text-white`}>
      {/* THE BRAND */}
      <section style={{ background: bg, color: fg }} className="pb-10 pt-[104px] md:pb-14 md:pt-[124px]">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)] lg:gap-16`}>
          <div className="flex flex-col">
            <Link href="/work" className="inline-flex min-h-11 items-center gap-2 self-start text-base font-semibold underline-offset-[6px] hover:underline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-current">
              <ArrowLeft className="h-4 w-4" /> All work
            </Link>
            <h1 className="mt-6 text-[clamp(36px,4.7vw,72px)] font-bold leading-[1.1] tracking-[-0.035em] md:mt-10">
              {p.heroPreTitle}{" "}
              {p.heroHighlight && <span className="mark" style={{ "--m": fg, "--t": bg } as React.CSSProperties}>{p.heroHighlight}</span>}{" "}
              {p.heroPostTitle}
            </h1>
            {p.description && <p className="mt-7 max-w-[60ch] text-[18px] leading-relaxed md:mt-9 md:text-[20px]">{p.description}</p>}
            {some(p.services) && <p className="mt-7 text-[17px] font-bold leading-relaxed lg:mt-auto lg:pt-10">{p.services!.map((x, i) => <span key={x}><span className="inline-block">{x}{i < p.services!.length - 1 ? "," : ""}</span> </span>)}</p>}
          </div>
          <div className="relative isolate h-[420px] overflow-hidden rounded-[24px] bg-[#1a1a1a] text-white shadow-[0_30px_80px_rgba(0,0,0,.28)] [container-type:size] md:h-[600px]">
            <Cover p={p} sizes="(min-width: 1024px) 540px, 100vw" />
          </div>
        </div>
        {facts.length > 0 && (
          <dl className={`${wrap} mt-12 md:mt-16`}>
            <div className="grid grid-cols-2 gap-x-6 border-t border-current/35 lg:grid-cols-4">
              {facts.map((m) => (
                <div key={`${m.value}${m.label}`} className="flex flex-col-reverse justify-end pt-6">
                  <dt className="mt-1.5 text-[16px] leading-snug">{m.label}</dt>
                  <dd className="text-[clamp(18px,5vw,26px)] font-bold leading-[1.05] tracking-[-0.03em] md:text-[clamp(26px,2.6vw,38px)]">{m.value}</dd>
                </div>
              ))}
            </div>
          </dl>
        )}
      </section>

      {/* THE WORK */}
      {(pictures.length > 0 || ownBanner || p.videoUrl) && (
        <section className={`${wrap} py-20 md:py-32`}>
          <h2 className={h2}>The work</h2>
          <div className="mt-10 md:mt-14">
            {ownBanner && (
              <div className="relative mb-10 aspect-[16/10] overflow-hidden rounded-[14px] md:mb-14 md:aspect-[2.2/1] md:rounded-[20px]">
                <Image src={ownBanner} alt={`${p.brand} brand visual`} fill sizes="(min-width: 1500px) 1436px, 100vw" className="object-cover" />
              </div>
            )}
            {pictures.length > 0 && <Gallery images={pictures} brand={p.brand} />}
            {p.videoUrl && <Film url={p.videoUrl} brand={p.brand} />}
          </div>
        </section>
      )}

      {/* IN THE WAY */}
      {some(p.challenges) && (
        <section className={`${wrap} pb-20 md:pb-32`}>
          <h2 className={h2}>What was in the way</h2>
          <ul className="mt-10 md:mt-14">{p.challenges!.map((c) => <Obstacle key={c.title} item={c} ink={ink} />)}</ul>
        </section>
      )}

      {/* WHAT WE DID: cards that pile up as you scroll */}
      {some(p.strategies) && (
        <section className={`${wrap} pb-20 md:pb-32`}>
          <h2 className={h2}>What we did about it</h2>
          <div className="mt-10 md:mt-14">
            {p.strategies!.map((s, i) => (
              <article key={s.title} className="pile" style={{ background: bg, color: fg, "--i": i, "--line": fg } as React.CSSProperties}>
                <div className="pile-text">
                  <h3 className="text-[31px] font-bold leading-[1.05] tracking-[-0.035em] text-balance md:text-[clamp(38px,4.2vw,64px)]">{s.title}</h3>
                  <p className="max-w-[42ch] text-[18px] leading-relaxed md:text-[21px]">{s.desc}</p>
                </div>
                {scenes.length > 0 && (
                  <div className="pile-pic">
                    <Image src={scenes[i % scenes.length].url!} alt="" fill sizes="(min-width: 768px) 46vw, 100vw" className={`object-cover ${ratio(scenes[i % scenes.length]) > 1.45 ? "object-left" : "object-[50%_30%]"}`} />
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* WHAT CHANGED */}
      {(some(p.stats) || some(p.outcomes)) && (
        <section style={{ background: bg, color: fg }} className="py-20 md:py-32">
          <div className={wrap}>
            <h2 className={h2}>What changed</h2>
            {some(p.stats) && (
              <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 md:mt-14 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]" style={{ "--n": Math.min(p.stats!.length, 4) } as React.CSSProperties}>
                {p.stats!.map((s) => (
                  <div key={s.stat}>
                    <p className="text-[30px] font-bold leading-[1.05] tracking-[-0.03em] text-balance md:text-[40px]">{s.stat}</p>
                    <p className="mt-3 max-w-[36ch] text-[17px] leading-relaxed">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
            {some(p.outcomes) && <div className="mt-14 md:mt-20"><Rows items={p.outcomes!} line="border-current/35" /></div>}
          </div>
        </section>
      )}

      {/* WHAT WE LEARNED */}
      {(p.quote || some(p.learnings)) && (
        <section className={`${wrap} py-20 md:py-32`}>
          {p.quote && <p className={`font-bold tracking-[-0.03em] text-pretty ${p.quote.length > 130 ? "max-w-[38ch] text-[26px] leading-[1.22] md:text-[42px]" : "max-w-[26ch] text-[32px] leading-[1.14] md:text-[60px]"}`}>{p.quote}</p>}
          {some(p.learnings) && (
            <>
              <h2 className={`text-[26px] font-bold tracking-[-0.02em] md:text-[34px] ${p.quote ? "mt-16 md:mt-24" : ""}`}>What we took from it</h2>
              <ul className="mt-7 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-9 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]" style={{ "--n": p.learnings!.length > 4 ? 3 : p.learnings!.length } as React.CSSProperties}>
                {p.learnings!.map((l) => (
                  <li key={l.title} className="border-t border-white/25 pt-5">
                    <h3 className="text-[21px] font-bold leading-tight tracking-tight">{l.title}</h3>
                    <p className="mt-2 max-w-[40ch] text-[17px] leading-relaxed text-gray-200">{l.desc}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          <Link href="/contact" className="mt-12 inline-flex min-h-14 items-center gap-2.5 rounded-xl bg-[#6495ED] px-8 text-lg font-bold text-black transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white md:mt-16">
            I want this for my brand <ArrowRight className="h-5 w-5" />
          </Link>
        </section>
      )}

      {/* NEXT */}
      {next && nextLook && (
        <section style={{ background: nextLook.bg, color: nextLook.fg }} className="overflow-hidden">
          <div className={`${wrap} grid items-end gap-10 pt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,480px)] md:gap-16 md:pt-20`}>
            <Link href={`/work/${next.slug}`} className="group block self-center focus-visible:outline-3 focus-visible:outline-offset-8 focus-visible:outline-current md:pb-20">
              <span className="text-[18px] font-semibold">Next brand</span>
              <span className="mt-2 block text-[clamp(44px,7vw,112px)] font-bold leading-[0.98] tracking-[-0.045em]">{next.brand}</span>
              <span className="mt-5 flex items-start gap-3 text-[18px] leading-snug md:text-[20px]"><span className="max-w-[36ch]">{next.desc}</span><ArrowRight className="mt-0.5 h-6 w-6 shrink-0 transition-transform group-hover:translate-x-2" /></span>
            </Link>
            <div className="relative isolate h-[340px] overflow-hidden rounded-t-[24px] bg-[#1a1a1a] text-white shadow-[0_0_70px_rgba(0,0,0,.28)] [container-type:size] md:h-[440px]">
              <Cover p={next} sizes="(min-width: 768px) 480px, 100vw" />
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
