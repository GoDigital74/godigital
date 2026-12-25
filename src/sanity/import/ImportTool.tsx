"use client";

import { useState } from "react";
import { definePlugin, useClient } from "sanity";
import { newCases } from "./data";

/** One-time tool. */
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
  const run = async () => {
    setBusy(true);
    for (const c of newCases) {
      try {
        await client.patch(`project-${c.slug}`).set({ bannerImage: await upload(`case/${c.slug}-banner`) }).commit();
        say(`${c.brand}: banner replaced`);
      } catch (e) { say(`${c.brand}: FAILED ${String(e)}`); }
    }
    say("DONE");
    setBusy(false);
  };

  return (
    <div style={{ padding: 32, maxWidth: 720, margin: "0 auto", lineHeight: 1.6 }}>
      <h1 style={{ fontSize: 28 }}>Case studies</h1>
      <p>Replaces the banners of the {newCases.length} newer case studies.</p>
      <button type="button" disabled={busy} onClick={run} style={{ margin: "20px 0", padding: "14px 24px", fontSize: 16, fontWeight: 700, borderRadius: 10, border: 0, background: "#6495ED", color: "#000", cursor: "pointer" }}>
        {busy ? "Working…" : "Replace banners"}
      </button>
      <pre id="import-log" style={{ whiteSpace: "pre-wrap" }}>{log.join("\n")}</pre>
    </div>
  );
}

export const importTool = definePlugin({ name: "case-study-import", tools: [{ name: "case-studies", title: "Case studies", component: ImportTool }] });
