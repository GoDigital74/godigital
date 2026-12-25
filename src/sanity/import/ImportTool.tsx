"use client";

import { useState } from "react";
import { definePlugin, useClient } from "sanity";
import { changes } from "./data";

type Row = { _key: string } & Record<string, unknown>;

/** One-time tool. */
function ImportTool() {
  const client = useClient({ apiVersion: "2024-03-01" });
  const [log, setLog] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const say = (s: string) => setLog((l) => [...l, s]);

  /** Reads `list[_key=="k"].field` from a document. */
  const read = (doc: Record<string, unknown>, path: string) => {
    const m = path.match(/^(\w+)\[_key=="(\w+)"\]\.(\w+)$/);
    if (!m) return doc[path];
    return (doc[m[1]] as Row[] | undefined)?.find((r) => r._key === m[2])?.[m[3]];
  };

  const run = async () => {
    setBusy(true);
    for (const c of changes) {
      try {
        const d = await client.fetch<Record<string, unknown> | null>(`*[_type=="project" && slug.current==$s && !(_id in path("drafts.**"))][0]`, { s: c.slug });
        if (!d) { say(`${c.brand}: not found`); continue; }
        const other = Object.entries(c.from).filter(([p, v]) => read(d, p) !== v).map(([p]) => `${p} = ${String(read(d, p))}`);
        if (other.length) { say(`${c.brand}: SKIPPED, changed by hand: ${other.join("; ")}`); continue; }
        await client.patch(String(d._id)).set(c.set).commit();
        say(`${c.brand}: updated`);
      } catch (e) { say(`${c.brand}: FAILED ${String(e)}`); }
    }
    say("DONE");
    setBusy(false);
  };

  return (
    <div style={{ padding: 32, maxWidth: 720, margin: "0 auto", lineHeight: 1.6 }}>
      <h1 style={{ fontSize: 28 }}>Case studies</h1>
      <p>Adds the results to {changes.length} case studies.</p>
      <button type="button" disabled={busy} onClick={run} style={{ margin: "20px 0", padding: "14px 24px", fontSize: 16, fontWeight: 700, borderRadius: 10, border: 0, background: "#6495ED", color: "#000", cursor: "pointer" }}>
        {busy ? "Working…" : "Add results"}
      </button>
      <pre id="import-log" style={{ whiteSpace: "pre-wrap" }}>{log.join("\n")}</pre>
    </div>
  );
}

export const importTool = definePlugin({ name: "case-study-import", tools: [{ name: "case-studies", title: "Case studies", component: ImportTool }] });
