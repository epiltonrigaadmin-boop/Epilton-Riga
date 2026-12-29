"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "./Photo";

export function RevealObserver() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("video[data-autoplay]"));
    if (!("IntersectionObserver" in window)) {
      videos.forEach((video) => video.play().catch(() => {}));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        });
      },
      { rootMargin: "200px 0px" },
    );
    videos.forEach((video) => io.observe(video));
    return () => io.disconnect();
  }, []);

  return null;
}

export function BeforeAfter({
  before,
  after,
  labels = ["До", "После"],
}: {
  before?: string;
  after?: string;
  labels?: [string, string];
}) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);

  const move = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, next)));
  };

  return (
    <div
      className="cx-ba"
      ref={box}
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons === 1) move(e.clientX);
      }}
    >
      <div className="cx-ba-layer cx-ba-after">
        {after ? <Photo src={after} alt={labels[1]} /> : <span>Фото «после»</span>}
      </div>
      <div className="cx-ba-layer cx-ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {before ? <Photo src={before} alt={labels[0]} /> : <span>Фото «до»</span>}
      </div>
      <em className="cx-ba-tag left">{labels[0]}</em>
      <em className="cx-ba-tag right">{labels[1]}</em>
      <div className="cx-ba-handle" style={{ left: `${pos}%` }} aria-hidden="true">
        <span>‹ ›</span>
      </div>
      <input
        className="cx-ba-range"
        type="range"
        min={4}
        max={96}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${labels[0]} / ${labels[1]}`}
      />
    </div>
  );
}
