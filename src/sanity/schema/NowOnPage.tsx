"use client";

import { useFormValue, type InputProps } from "sanity";
import { industryNames, results, services } from "@/lib/work-data";
import { findWork } from "@/lib/work-new";

/** Under each "Work Page" field: what the website shows while the field is empty. */
export function NowOnPage(props: InputProps) {
  const slug = useFormValue(["slug"]) as { current?: string } | undefined;
  const brand = useFormValue(["brand"]) as string | undefined;
  const w = findWork(slug?.current, brand);
  const r = w && results.find((x) => x.id === w.id);
  const field = String(props.path[props.path.length - 1]);
  const now: Record<string, string | undefined> = w
    ? {
        workHeadline: w.headline,
        workStuck: w.stuck,
        workDid: w.did.map((d, i) => `${i + 1}. ${d}`).join("\n"),
        workNow: w.now,
        workSource: w.source,
        workIndustry: industryNames[w.industry],
        workServices: w.services.map((s) => services[s].name).join(", "),
        resultFigure: r?.figure,
        resultMeans: r?.means,
      }
    : {};
  const filled = Array.isArray(props.value) ? props.value.length > 0 : Boolean(props.value);
  return (
    <div>
      {props.renderDefault(props)}
      {now[field] && !filled && (
        <p style={{ margin: "8px 0 0", fontSize: 13, lineHeight: 1.5, whiteSpace: "pre-line", opacity: 0.8 }}>
          <strong>On the page now:</strong> {now[field]}
        </p>
      )}
    </div>
  );
}
