"use client";

import { useState } from "react";
import { definePlugin, useClient } from "sanity";
import { fixes, newCases, type P } from "./data";

/** Fills /studio with the missing case studies and repairs the older ones. Safe to run twice: it never overwrites a brand that exists. */
function ImportTool() {
  const client = useClient({ apiVersion: "2024-03-01" });
  const [log, setLog] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const say = (s: string) => setLog((l) => [...l, s]);

  const upload = async (file: string) => {
    const r = await fetch(`/work-media/${file}.webp`);
    if (!r.ok) throw new Error(`${file}.webp not found`);
    const asset = await client.assets.upload("image", await r.blob(), { filename: `${file.replace("/", "-")}.webp` });
    return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
  };
  const pairs = (p: P, a: string, b: string) => p.map(([x, y], i) => ({ _key: `k${i + 1}`, [a]: x, [b]: y }));
  const pictures = async (list: [string, string, string][], tag: string) => {
    const out = [];
    for (const [i, [file, title, desc]] of list.entries()) out.push({ _key: `${tag}${i + 1}`, image: await upload(file), title, desc });
    return out;
  };

  const run = async () => {
    setBusy(true);
    const have = new Set(await client.fetch<string[]>(`*[_type=="project"].slug.current`));
    for (const c of newCases) {
      if (have.has(c.slug)) { say(`${c.brand}: already there`); continue; }
      try {
        await client.create({
          _type: "project", _id: `project-${c.slug}`, brand: c.brand, slug: { _type: "slug", current: c.slug }, category: c.category, desc: c.desc,
          seoTitle: c.seoTitle, seoDescription: c.seoDescription,
          coverImage: await upload(`case/${c.slug}-cover`), bannerImage: await upload(`case/${c.slug}-banner`),
          cardMetrics: pairs(c.card, "value", "label"),
          heroPreTitle: c.hero[0], heroHighlight: c.hero[1], heroPostTitle: c.hero[2],
          description: c.description, services: c.services,
          stats: pairs(c.stats, "stat", "label"), challenges: pairs(c.challenges, "title", "desc"), strategies: pairs(c.strategies, "title", "desc"),
          images: await pictures(c.images, "w"),
          outcomes: pairs(c.outcomes, "title", "desc"), learnings: pairs(c.learnings, "title", "desc"), quote: c.quote,
        });
        say(`${c.brand}: created`);
      } catch (e) { say(`${c.brand}: FAILED ${String(e)}`); }
    }
    for (const f of fixes) {
      try {
        const d = await client.fetch<{ _id: string; seoTitle?: string; images?: { _key: string; image?: { asset?: unknown }; title?: string; desc?: string }[] } | null>(
          `*[_type=="project" && slug.current==$s && !(_id in path("drafts.**"))][0]{_id,seoTitle,images}`, { s: f.slug });
        if (!d) { say(`${f.slug}: not found`); continue; }
        if (d.seoTitle) { say(`${f.slug}: already repaired`); continue; }
        // Keep every real picture, name the ones without a name, drop the empty slots.
        const kept = (d.images ?? []).filter((i) => i.image?.asset).map((i, n) => ({ ...i, title: i.title || f.titles?.[n]?.[0], desc: i.desc || f.titles?.[n]?.[1] }));
        await client.patch(d._id).set({ seoTitle: f.seoTitle, seoDescription: f.seoDescription, ...f.set, images: [...kept, ...(await pictures(f.add ?? [], "add"))] }).commit();
        say(`${f.slug}: repaired`);
      } catch (e) { say(`${f.slug}: FAILED ${String(e)}`); }
    }
    say("DONE");
    setBusy(false);
  };

  return (
    <div style={{ padding: 32, maxWidth: 720, margin: "0 auto", lineHeight: 1.6 }}>
      <h1 style={{ fontSize: 28 }}>Case studies</h1>
      <p>Adds the {newCases.length} missing case studies with pictures, and repairs the older {fixes.length}.</p>
      <button type="button" disabled={busy} onClick={run} style={{ margin: "20px 0", padding: "14px 24px", fontSize: 16, fontWeight: 700, borderRadius: 10, border: 0, background: "#6495ED", color: "#000", cursor: "pointer" }}>
        {busy ? "Working…" : "Add and repair case studies"}
      </button>
      <pre id="import-log" style={{ whiteSpace: "pre-wrap" }}>{log.join("\n")}</pre>
    </div>
  );
}

export const importTool = definePlugin({ name: "case-study-import", tools: [{ name: "case-studies", title: "Case studies", component: ImportTool }] });
