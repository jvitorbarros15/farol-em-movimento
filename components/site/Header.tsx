"use client";

import { useEffect, useRef, useState } from "react";
import { Currents } from "../brand/Currents";
import { content } from "../../lib/content.ts";

export function Header({ ctaHref }: { ctaHref: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((cur) => (cur === e.target.id ? null : cur));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const l of content.nav) {
      const el = document.getElementById(l.href.slice(1));
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const renderLinks = (onClick?: () => void) =>
    content.nav.map((l) => (
      <li key={l.href}>
        <a href={l.href} aria-current={active === l.href.slice(1) ? "location" : undefined} onClick={onClick}>
          {l.label}
        </a>
      </li>
    ));

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <a className="brand" href="#inicio" aria-label="Farol em Movimento, início">
          <Currents variant="band" className="brand__mark" />
          <span className="brand__word">
            Farol <span>em Movimento</span>
          </span>
        </a>
        <nav aria-label="Seções" className="site-nav">
          <ul>{renderLinks()}</ul>
        </nav>
        <a className="btn btn--sm site-header__cta" href={ctaHref} target="_blank" rel="noopener noreferrer">
          {content.cta}
        </a>
        <details ref={menuRef} className="menu" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? "Fechar" : "Menu"}</summary>
          <ul>{renderLinks(() => setOpen(false))}</ul>
        </details>
      </div>
    </header>
  );
}
