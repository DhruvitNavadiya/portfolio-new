"use client";

import { useState } from "react";
import { BUILDING, findPlace, hasStock, placeCode, type Place } from "@/lib/demo-logic";

const U = 34;
const BAY = 1.3,
  LEVEL = 1.02,
  AISLE = 3.3;
/* Isometric: x runs along the bays, y across the aisles, z up */
const at = (x: number, y: number, z: number) => [(x - y) * 0.866 * U, ((x + y) / 2 - z) * U] as const;
const poly = (...pts: (readonly [number, number])[]) => pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");

function faces(x: number, y: number, z: number, w: number, d: number, h: number) {
  return {
    top: poly(at(x, y, z + h), at(x + w, y, z + h), at(x + w, y + d, z + h), at(x, y + d, z + h)),
    front: poly(at(x, y + d, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x, y + d, z + h)),
    side: poly(at(x + w, y, z), at(x + w, y + d, z), at(x + w, y + d, z + h), at(x + w, y, z + h)),
  };
}

/* Back to front, so nearer boxes cover the ones behind them */
const PLACES: Place[] = Array.from({ length: BUILDING.aisles }, (_, a) =>
  Array.from({ length: BUILDING.bays }, (_, b) => BUILDING.levels.map((_, level) => ({ aisle: a + 1, bay: b + 1, level }))),
).flat(2);

const origin = (p: Place) => [(p.bay - 1) * BAY, (p.aisle - 1) * AISLE, p.level * LEVEL] as const;
const same = (a: Place | null, b: Place) => a?.aisle === b.aisle && a.bay === b.bay && a.level === b.level;

export function RackDemo() {
  const [text, setText] = useState("PAL.2.7.C");
  const [place, setPlace] = useState<Place | null>({ aisle: 2, bay: 7, level: 2 });
  const [error, setError] = useState("");

  const go = (code: string) => {
    setText(code);
    const r = findPlace(code);
    setPlace("place" in r ? r.place : null);
    setError("error" in r ? r.error : "");
  };

  return (
    <figure className="demo">
      <figcaption className="demo-title">Type a location code, or pick a box.</figcaption>
      <div className="grid lg:grid-cols-[17rem_1fr] gap-x-10 gap-y-6 items-center">
        <div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              go(text);
            }}
            className="flex flex-wrap gap-2"
          >
            <label htmlFor="rack-code" className="sr-only">
              Location code
            </label>
            <input
              id="rack-code"
              value={text}
              onChange={(e) => setText(e.target.value)}
              autoComplete="off"
              spellCheck={false}
              aria-describedby="rack-result"
              className="h-11 w-40 bg-transparent border border-white/50 px-3 text-base text-white"
            />
            <button className="h-11 px-5 bg-white text-black font-medium cursor-pointer hover:bg-white/85">Go</button>
            {["pal 1 3 a", "3-10-d", "PAL.3.33.B"].map((c) => (
              <button key={c} type="button" onClick={() => go(c)} className="chip">
                {c}
              </button>
            ))}
          </form>
          <p id="rack-result" aria-live="polite" className="mt-8 text-white/70 min-h-[4.5em] md:min-h-[3em]">
            {place ? (
              <>
                <strong className="block text-2xl md:text-3xl font-semibold tracking-tight text-white mb-1">{placeCode(place)}</strong>
                Aisle {place.aisle}, bay {place.bay}, level {BUILDING.levels[place.level]}.{" "}
                {hasStock(place) ? "Stock recorded here." : "No stock recorded. That doesn’t prove the shelf is empty."}
              </>
            ) : (
              <>
                <strong className="block text-2xl md:text-3xl font-semibold tracking-tight text-white mb-1">Unknown place</strong>
                {error}
              </>
            )}
          </p>
        </div>
        <svg
          viewBox="-235 -145 625 495"
          className="w-full touch-manipulation"
          role="img"
          aria-label="Three pallet racks, ten bays long and four levels high, drawn in 3D"
        >
          {PLACES.map((p) => {
            const [x, y, z] = origin(p);
            const picked = same(place, p);
            const stock = hasStock(p);
            const f = faces(x + 0.08, y + 0.05, z + 0.08, BAY - 0.2, 0.9, 0.74);
            const shelf = faces(x, y, z - 0.03, BAY, 1, 0.05);
            const dim = place && place.aisle !== p.aisle;
            return (
              <g
                key={placeCode(p)}
                onClick={() => go(placeCode(p))}
                className="[&_polygon]:transition-[fill,stroke] [&_polygon]:duration-300 cursor-pointer group"
              >
                <polygon points={shelf.top} fill="#000" stroke={dim ? "#2c2c2c" : "#8a8a8a"} strokeWidth={0.7} />
                <polygon points={shelf.front} fill={dim ? "#2c2c2c" : "#8a8a8a"} />
                {!picked && (
                  <g stroke={stock ? "#000" : "transparent"} strokeWidth={0.6} className="group-hover:brightness-150">
                    <polygon points={f.top} fill={stock ? (dim ? "#2e2e2e" : "#8f8f8f") : "transparent"} />
                    <polygon points={f.front} fill={stock ? (dim ? "#1f1f1f" : "#5a5a5a") : "transparent"} />
                    <polygon points={f.side} fill={stock ? (dim ? "#131313" : "#343434") : "transparent"} />
                  </g>
                )}
              </g>
            );
          })}
          {place && <Picked key={placeCode(place)} place={place} />}
        </svg>
      </div>
    </figure>
  );
}

/** Drawn last and pulled out into the aisle, so nothing covers it */
function Picked({ place }: { place: Place }) {
  const [x, y, z] = origin(place);
  const stock = hasStock(place);
  const f = faces(x + 0.08, y + 0.05, z + 0.08, BAY - 0.2, 0.9, 0.74);
  const [dx, dy] = at(0, 1.15, 0);
  return (
    <g
      className="rack-picked"
      style={{ "--dx": `${dx}px`, "--dy": `${dy}px` } as React.CSSProperties}
      stroke={stock ? "#000" : "#fff"}
      strokeDasharray={stock ? undefined : "3 2"}
      strokeWidth={stock ? 0.6 : 1.4}
    >
      <polygon points={f.top} fill={stock ? "#fff" : "#000"} />
      <polygon points={f.front} fill={stock ? "#d9d9d9" : "#000"} />
      <polygon points={f.side} fill={stock ? "#a8a8a8" : "#000"} />
    </g>
  );
}
