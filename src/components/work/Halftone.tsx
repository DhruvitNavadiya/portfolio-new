"use client";

import Image from "next/image";
import { ViewTransition } from "react";

type Props = {
  id: string;
  alt: string;
  sizes: string;
  className?: string;
  /** Develops from halftone to colour once, on load */
  develop?: boolean;
};

/** A project's picture as white dots on black, like the portrait. Colour comes through around the pointer. */
export function Halftone({ id, alt, sizes, className = "", develop }: Props) {
  return (
    <ViewTransition name={`work-${id}`} share="auto" default="none">
      <span
        className={`halftone ${develop ? "halftone-develop" : ""} ${className}`}
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
          e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
        }}
      >
        <Image src={`/work/${id}/cover.webp`} alt={alt} fill sizes={sizes} preload={develop} className="object-cover" />
        <Image src={`/work/${id}/dots.png`} alt="" fill unoptimized preload={develop} className="halftone-dots object-cover" />
      </span>
    </ViewTransition>
  );
}
