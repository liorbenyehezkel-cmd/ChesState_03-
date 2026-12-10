"use client";

import { useCallback, useEffect, useState } from "react";
import { useT } from "@/lib/i18n/dash/useT";
import { cn } from "@/lib/cn";

export function ProjectGallery({
  images,
  title,
  city,
}: {
  images: string[];
  title: string;
  city: string;
}) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const count = images.length;

  const go = useCallback(
    (step: number) => setIndex((current) => (current + step + count) % count),
    [count],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      const rtl = document.documentElement.dir === "rtl";
      if (event.key === "ArrowRight") go(rtl ? -1 : 1);
      if (event.key === "ArrowLeft") go(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  return (
    <div
      className="relative h-64 overflow-hidden rounded-3xl bg-navy sm:h-[420px]"
      role="region"
      aria-roledescription={t("Photo gallery")}
      aria-label={title}
    >
      {images.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={t("{title}, photo {n} of {count}", { title, n: i + 1, count })}
          aria-hidden={i !== index}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out",
            i === index ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081424] via-[#081424]/10 to-transparent" />

      <p className="absolute bottom-6 start-6 font-sans text-[12px] uppercase tracking-[0.14em] text-gold/90">
        {city}
      </p>

      {count > 1 && (
        <>
          <GalleryArrow side="left" label={t("Previous photo")} onClick={() => go(-1)} />
          <GalleryArrow side="right" label={t("Next photo")} onClick={() => go(1)} />
          <div className="absolute bottom-6 end-6 flex items-center gap-3">
            <div className="flex gap-1.5">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={t("Show photo {n}", { n: i + 1 })}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === index ? "w-6 bg-[#F8F6F0]" : "w-2 bg-white/45 hover:bg-white/70",
                  )}
                />
              ))}
            </div>
            <span className="rounded-full bg-black/40 px-2.5 py-1 font-sans text-[12px] tabular-nums text-white/85 backdrop-blur-sm">
              {index + 1} / {count}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

/* Arrows sit on the physical left and right, so "left" always goes back on screen. */
function GalleryArrow({
  side,
  label,
  onClick,
}: {
  side: "left" | "right";
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/55",
        side === "left" ? "left-4" : "right-4",
      )}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path
          d={side === "left" ? "M11 3.5L5.5 9l5.5 5.5" : "M7 3.5L12.5 9 7 14.5"}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
