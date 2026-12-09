"use client";

import { useEffect, useRef, useState } from "react";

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

  return null;
}

export function BeforeAfter({ before, after }: { before?: string; after?: string }) {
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
        {after ? <img src={after} alt="После процедуры" /> : <span>Фото «после»</span>}
      </div>
      <div className="cx-ba-layer cx-ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {before ? <img src={before} alt="До процедуры" /> : <span>Фото «до»</span>}
      </div>
      <em className="cx-ba-tag left">До</em>
      <em className="cx-ba-tag right">После</em>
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
        aria-label="Сравнить до и после"
      />
    </div>
  );
}
