"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { procedureHref, procedureMenuLabel, procedures } from "@/data/procedures";

type Lang = "ru" | "lv";

export function ProceduresMenu({ lang = "ru", tone = "light" }: { lang?: Lang; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={`proc-menu proc-menu-${tone} ${open ? "is-open" : ""}`}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        hoverRef.current = true;
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        hoverRef.current = false;
        setOpen(false);
      }}
    >
      <button
        type="button"
        className="proc-menu-trigger"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => (hoverRef.current ? true : !value))}
      >
        {procedureMenuLabel[lang]}
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      <div className="proc-menu-panel">
        <ul>
          {procedures.map((item) => (
            <li key={item.slug}>
              <a href={procedureHref(item.slug, lang)} onClick={() => setOpen(false)}>
                {item[lang]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ProceduresMobileList({ lang = "ru", onNavigate }: { lang?: Lang; onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`proc-mobile ${open ? "is-open" : ""}`}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {procedureMenuLabel[lang]}
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      <div className="proc-mobile-list">
        {procedures.map((item) => (
          <a key={item.slug} href={procedureHref(item.slug, lang)} onClick={onNavigate}>
            {item[lang]}
          </a>
        ))}
      </div>
    </div>
  );
}
