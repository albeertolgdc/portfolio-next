"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { content, type Lang } from "@/data/content";

export default function Nav({ lang }: { lang: Lang }) {
  const t = content[lang];
  const other = lang === "es" ? "en" : "es";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => obs.observe(s));
    return () => { window.removeEventListener("scroll", onScroll); obs.disconnect(); };
  }, []);
  const links = [
    ["about", t.nav.about], ["projects", t.nav.projects], ["lab", t.nav.lab], ["concept", t.nav.concept],
  ] as const;
  return (
    <nav>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="container">
        <Link className="brand" href={`/${lang}`}><img src="/assets/logo.png" alt="" width={34} height={34} style={{ verticalAlign: "middle", marginRight: 8, borderRadius: 6 }} />BERTYY <span>WORKS</span></Link>
        <div className={`navlinks${open ? " open" : ""}`}>
          {links.map(([id, label]) => (
            <a key={id} className={`navlink${active === id ? " active" : ""}`} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <Link className="lang" href={`/${other}`} aria-label="Switch language">{other.toUpperCase()}</Link>
        <button className="burger" aria-label={lang === "es" ? "Abrir menú" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      </div>
    </nav>
  );
}
