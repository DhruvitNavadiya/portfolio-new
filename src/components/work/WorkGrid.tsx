"use client";

import Link from "next/link";
import { useState } from "react";
import { AREAS, type Area } from "@/content/projects";
import { Halftone } from "./Halftone";

type Item = { id: string; title: string; line: string; area: Area };

export function WorkGrid({ items }: { items: Item[] }) {
  const [area, setArea] = useState<Area | null>(null);
  const shown = items.filter((p) => !area || p.area === area);

  return (
    <>
      <fieldset className="flex flex-wrap gap-2 mb-10 md:mb-14">
        <legend className="sr-only">Show projects about</legend>
        {[null, ...AREAS].map((a) => (
          <label key={a ?? "all"} className="chip has-checked:bg-white has-checked:text-black has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white">
            <input type="radio" name="area" className="sr-only" checked={area === a} onChange={() => setArea(a)} />
            {a ?? "Everything"}
            <span className="ml-2 opacity-60 tabular-nums">{a ? items.filter((p) => p.area === a).length : items.length}</span>
          </label>
        ))}
      </fieldset>
      <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-12 md:gap-y-16">
        {shown.map((p, i) => (
          <li key={p.id} className={!area && i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
            <Link href={`/work/${p.id}`} className="block group">
              <Halftone id={p.id} alt="" sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" className="aspect-[16/10]" />
              <h2 className="mt-4 text-xl md:text-2xl font-semibold tracking-tight group-hover:underline underline-offset-4 decoration-1">{p.title}</h2>
              <p className="mt-1.5 text-white/70 max-w-[46ch]">{p.line}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
