"use client";

import { useState } from "react";
import { decide } from "@/lib/demo-logic";

const DOCS = ["ID card", "Tax record", "Contract", "Statutory form"];
const UNREADABLE = "Can’t be read";
const OPTIONS = ["12 March 1994", "12 May 1994", "31 June 1994", UNREADABLE];
const HEADLINE = { written: "Written to payroll", overruled: "Written, with a note", ask: "Sent to a person" };

export function VoteDemo() {
  const [says, setSays] = useState([OPTIONS[0], OPTIONS[0], OPTIONS[1], OPTIONS[1]]);
  const verdict = decide(says.map((s) => (s === UNREADABLE ? null : s)));

  return (
    <figure className="demo">
      <figcaption className="demo-title">Four documents, one date of birth. Change what they say.</figcaption>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {DOCS.map((doc, i) => {
          const differs = verdict.value && says[i] !== UNREADABLE && says[i] !== verdict.value;
          return (
            <label
              key={doc}
              className={`relative flex flex-col justify-between gap-10 bg-white text-black p-3 md:p-4 [clip-path:polygon(0_0,calc(100%-20px)_0,100%_20px,100%_100%,0_100%)] transition-transform duration-300 ${
                differs ? "motion-safe:-rotate-2 motion-safe:translate-y-1" : ""
              }`}
            >
              <span className="font-semibold text-sm">{doc}</span>
              <span>
                <span className="block text-xs text-black/60 mb-1">Date of birth</span>
                <select
                  aria-label={`${doc}, date of birth`}
                  value={says[i]}
                  onChange={(e) => setSays(says.map((s, j) => (j === i ? e.target.value : s)))}
                  className={`w-full h-11 bg-transparent border-b border-black/40 text-base cursor-pointer ${differs ? "line-through" : ""}`}
                >
                  {OPTIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </span>
            </label>
          );
        })}
      </div>
      <div aria-live="polite" className="mt-6 grid md:grid-cols-[1fr_1.4fr] gap-2 md:gap-8 items-baseline">
        <p className="text-white text-2xl md:text-3xl font-semibold tracking-tight">{HEADLINE[verdict.kind]}</p>
        <p className="text-white/70">
          {verdict.value && <strong className="text-white font-medium">{verdict.kind === "ask" ? `Best guess: ${verdict.value}. ` : `${verdict.value}. `}</strong>}
          {verdict.reason}
        </p>
      </div>
    </figure>
  );
}
