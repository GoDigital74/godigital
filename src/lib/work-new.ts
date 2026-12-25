import { industryNames, results, services as serviceNames, works, type Industry, type Service, type Work } from "./work-data";

/** A brand as it is filled in at /studio. Everything under "work" is optional. */
export interface CaseStudy {
  id: string;
  title: string;
  desc?: string | null;
  category?: string | null;
  date?: string | null;
  services?: string[] | null;
  metrics?: { value?: string; label?: string }[] | null;
  image?: string | null;
  work?: {
    headline?: string | null;
    stuck?: string | null;
    did?: string[] | null;
    now?: string | null;
    source?: string | null;
    industry?: string | null;
    services?: string[] | null;
    figure?: string | null;
    means?: string | null;
    pictures?: { url?: string | null; w?: number | null; h?: number | null; cap?: string | null }[] | null;
    onlyMine?: boolean | null;
    ownCover?: boolean | null;
    hide?: boolean | null;
  } | null;
}

export interface Picture { url: string; w: number; h: number; cap?: string }
/** One of the brands in work-data.ts, with whatever has been changed at /studio on top. */
export interface WallWork extends Work { kind: "work"; pictures: Picture[]; cover: string | null }
/** A brand that exists only at /studio. */
export interface NewBrand {
  kind: "new";
  id: string;
  name: string;
  headline: string;
  image: string | null;
  industry: Industry | null;
  services: Service[];
  source: string;
}
export interface Result { id: string; figure: string; means: string }

export const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const text = (s?: string | null) => s?.trim() || undefined;
const list = (a?: string[] | null) => {
  const x = (a ?? []).map((s) => s?.trim()).filter(Boolean);
  return x.length ? x : undefined;
};
const industryOf = (s?: string | null) => (s && s in industryNames ? (s as Industry) : undefined);
const servicesOf = (a?: string[] | null) => {
  const x = (a ?? []).filter((s) => s in serviceNames) as Service[];
  return x.length ? x : undefined;
};

const byCategory: Record<string, Industry> = {
  "Personal Care": "skincare",
  "Beauty & Skin Care": "skincare",
  "Hospitality & Food": "food",
  "Fashion & Lifestyle": "fashion",
  "Manufacturing & Packaging": "packaging",
  Automotive: "auto",
  "Health & Wellness": "wellness",
  "Home & Decor": "home",
  "Sports & Leisure": "sports",
  Software: "software",
  Pets: "pets",
  Spiritual: "spiritual",
  "Awards & Gifts": "awards",
};

const byWord: [Service, RegExp][] = [
  ["shopify", /shopify|website|web design|store design/i],
  ["ads", /\bads?\b|advertis|performance marketing|ppc/i],
  ["social", /social|instagram|content|reels?\b/i],
  ["amazon", /amazon|marketplace/i],
  ["seo", /\bseo\b|search engine/i],
];

/** The page's own entry for a brand typed at /studio, matched by slug or by name. */
export const findWork = (slug?: string | null, name?: string | null) =>
  works.find((w) => (slug && plain(w.slug ?? w.id) === plain(slug)) || (name && plain(w.name) === plain(name)) || (slug && plain(w.id) === plain(slug)));

/**
 * Decides what the Work page shows. Only brands that have an entry at /studio appear: no entry, no brand.
 * work-data.ts adds the hand-made cover and the short text to those entries, unless the same field is filled at /studio.
 * Brands that exist only at /studio come back in `fresh`, in the order given (newest first).
 */
export function mergeStudio(studies: CaseStudy[]) {
  const edits = new Map<string, CaseStudy>();
  const fresh: NewBrand[] = [];
  const numbers = new Map<string, Result>();
  const added: Result[] = [];

  for (const c of studies) {
    if (!c.id || !c.title) continue;
    const k = c.work ?? {};
    const own = findWork(c.id, c.title);
    if (own) {
      if (!edits.has(own.id)) edits.set(own.id, c);
      continue;
    }
    if (k.hide) continue;
    const about = `${c.title} ${c.desc ?? ""}`;
    const did = [...(c.services ?? []), c.desc ?? ""].join(", ");
    const m = c.metrics?.[0];
    fresh.push({
      kind: "new",
      id: c.id,
      name: c.title,
      headline: text(k.headline) ?? (m?.value ? `${m.value} ${m.label ?? ""}`.trim() : c.desc ?? ""),
      image: c.image ?? null,
      industry: industryOf(k.industry) ?? (/jewel/i.test(about) ? "jewellery" : /watch|eyewear|optical/i.test(about) ? "watches" : byCategory[c.category ?? ""] ?? null),
      services: servicesOf(k.services) ?? byWord.filter(([, r]) => r.test(did)).map(([s]) => s),
      source: text(k.source) ?? "Figure from our published case study.",
    });
    if (text(k.figure)) added.push({ id: c.id, figure: text(k.figure)!, means: text(k.means) ?? "" });
  }

  const wall: WallWork[] = [];
  for (const w of works) {
    const c = edits.get(w.id);
    const k = c?.work ?? {};
    if (!c || k.hide) continue;
    const pictures = (k.pictures ?? []).flatMap((p) => (p?.url && p.w && p.h ? [{ url: p.url, w: p.w, h: p.h, cap: text(p.cap) }] : []));
    wall.push({
      ...w,
      kind: "work",
      slug: c.id,
      headline: text(k.headline) ?? w.headline,
      stuck: text(k.stuck) ?? w.stuck,
      did: list(k.did) ?? w.did,
      now: text(k.now) ?? w.now,
      source: text(k.source) ?? w.source,
      industry: industryOf(k.industry) ?? w.industry,
      services: servicesOf(k.services) ?? w.services,
      shots: k.onlyMine && pictures.length ? [] : w.shots,
      pictures,
      cover: k.ownCover ? c.image ?? null : null,
    });
    const base = results.find((r) => r.id === w.id);
    const figure = text(k.figure) ?? base?.figure;
    if (figure) numbers.set(w.id, { id: w.id, figure, means: text(k.means) ?? base?.means ?? "" });
  }
  const order = new Map(results.map((r, i) => [r.id, i]));
  const rows = [...numbers.values()].sort((a, b) => (order.get(a.id) ?? 99) - (order.get(b.id) ?? 99));
  return { fresh, wall, numbers: [...rows, ...added] };
}
