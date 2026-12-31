"use client";

import { useState } from "react";
import { BACKUP_TAKES, hedge } from "@/lib/demo-logic";

const SCALE = 7; // seconds across the track
const pct = (s: number) => `${(s / SCALE) * 100}%`;
const secs = (s: number) => `${s.toFixed(1)} s`;

function Slider({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <label className="block">
      <span className="flex justify-between gap-4 text-sm text-white/70">
        {label}
        <output className="text-white tabular-nums">{secs(value)}</output>
      </span>
      <input type="range" min={min} max={max} step={0.1} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full h-11 accent-white cursor-pointer" />
    </label>
  );
}

export function HedgeDemo() {
  const [first, setFirst] = useState(4.6);
  const [wait, setWait] = useState(1.5);
  const [booking, setBooking] = useState(false);
  const { asksAgain, second, done } = hedge(first, wait);

  const rows = [
    { name: "First request", from: 0, to: first },
    ...(asksAgain ? [{ name: "Second request", from: wait, to: second }] : []),
  ];

  return (
    <figure className="demo">
      <figcaption className="demo-title">Make the first answer slow, and see when asking twice pays off.</figcaption>

      <fieldset className="flex flex-wrap gap-2 mb-6">
        <legend className="sr-only">What the request does</legend>
        {["Look up an order", "Book a return"].map((name, i) => (
          <label key={name} className="chip has-checked:bg-white has-checked:text-black has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white">
            <input type="radio" name="hedge-kind" className="sr-only" checked={booking === !!i} onChange={() => setBooking(!!i)} />
            {name}
          </label>
        ))}
      </fieldset>

      <div className="grid md:grid-cols-2 gap-x-8 gap-y-2">
        <Slider label="The first answer takes" value={first} min={0.3} max={SCALE} onChange={setFirst} />
        <Slider label="Ask again after" value={wait} min={0.5} max={5} onChange={setWait} />
      </div>

      <div className="relative mt-6 h-28 border-x border-white/25" aria-hidden>
        {rows.map((r, i) => {
          const wins = booking || r.to === done;
          const inside = r.to - r.from > 2.2;
          return (
            <div key={r.name} className="absolute h-11" style={{ left: pct(r.from), width: pct(r.to - r.from), top: i * 56 }}>
              <span className={`block h-full ${wins ? "bg-white" : "bg-[repeating-linear-gradient(135deg,#666_0_2px,transparent_2px_7px)] border border-white/40"}`} />
              <span
                className={`absolute top-1/2 -translate-y-1/2 px-1.5 text-sm whitespace-nowrap ${inside && wins ? "text-black" : "text-white bg-black"}`}
                style={inside ? { left: 8 } : r.to > SCALE / 2 ? { right: "calc(100% + 6px)" } : { left: "calc(100% + 6px)" }}
              >
                {r.name}
              </span>
            </div>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-6 text-white/70 min-h-[4.5em] md:min-h-[3em]">
        <strong className="block text-2xl md:text-3xl font-semibold tracking-tight text-white mb-2">
          {booking ? (asksAgain ? "Booked twice" : `Booked once, in ${secs(first)}`) : `Answer after ${secs(done)}`}
        </strong>
        {booking
          ? asksAgain
            ? "Both requests get through, so one parcel is now two returns. This is why a booking uses a lock and a check, never a second try."
            : "The first request was quick enough, so nothing went wrong. That is luck, not safety."
          : asksAgain
            ? done < first
              ? `The second request took ${secs(BACKUP_TAKES)} and came back first, ${secs(first - done)} sooner than waiting.`
              : "The first answer still won. The second request cost one extra call and did no harm."
            : "The first answer came back in time, so there was no need to ask again."}
      </p>
    </figure>
  );
}
