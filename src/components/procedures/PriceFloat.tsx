"use client";

import { useEffect, useState } from "react";

export function PriceFloat({ price, label, href }: { price: string | null; label: string; href: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 700;
      setShown(window.scrollY > 640 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!price) return null;

  return (
    <a className={`pt-float${shown ? " is-on" : ""}`} href={href} target="_blank" rel="noreferrer" aria-hidden={!shown} tabIndex={shown ? 0 : -1}>
      <span>{price}</span>
      <b>{label}</b>
    </a>
  );
}
