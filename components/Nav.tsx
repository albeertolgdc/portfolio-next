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
  const [taps, setTaps] = useState(0);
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
    ["about", t.nav.about, false, ""], ["projects", t.nav.projects, false, ""], ["lab", t.nav.lab, false, ""], ["concept", t.nav.concept, false, ""],
    ["journey", t.nav.journey, true, t.nav.journeyFull], ["skills", t.nav.skills, true, t.nav.skillsFull], ["contact", t.nav.contact, true, ""],
  ] as const;
  return (
    <nav className="site-nav">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="container">
        <Link className="brand" href={`/${lang}`} onClick={(e) => { const t = taps + 1; setTaps(t); if (t >= 3) { setTaps(0);
          const canvas = document.createElement("canvas");
          canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100svh;pointer-events:none;z-index:80";
          canvas.width = innerWidth; canvas.height = innerHeight; document.body.appendChild(canvas);
          const ctx = canvas.getContext("2d")!;
          const colors = ["#ff5a78", "#ffb86b", "#ff2e63", "#ffffff", "#c77dff"];
          const rect = (e.currentTarget as HTMLElement).querySelector("img")!.getBoundingClientRect(); const ox = rect.left + rect.width / 2, oy = rect.top + rect.height / 2; const parts = Array.from({ length: 650 }, () => { const a = Math.random() * Math.PI * 2, sp = 5 + Math.random() * (innerWidth / 22); return { x: ox, y: oy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3, r: 1.5 + Math.random() * 3.5, c: colors[Math.floor(Math.random() * colors.length)] }; });
          const start = performance.now();
          const tick = (now: number) => { const el = (now - start) / 1000; ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (const q of parts) { q.vy += .18; q.x += q.vx; q.y += q.vy; q.vx *= .995;
              ctx.globalAlpha = Math.max(0, 1 - el / 2.2); ctx.fillStyle = q.c; ctx.shadowColor = q.c; ctx.shadowBlur = 12;
              ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2); ctx.fill(); }
            if (el < 2.3) requestAnimationFrame(tick); else canvas.remove(); };
          requestAnimationFrame(tick);
        } }}><img src="/assets/logo.png" alt="" width={34} height={34} style={{ verticalAlign: "middle", marginRight: 8, borderRadius: 6 }} />BERTYY <span>WORKS</span></Link>
        <div className={`navlinks${open ? " open" : ""}`}>
          {links.map(([id, label, extra, full]) => (
            <a key={id} className={`navlink${extra ? " navlink-extra" : ""}${active === id ? " active" : ""}`} href={`#${id}`} onClick={() => setOpen(false)}>{full ? <><span className="nav-label-short">{label}</span><span className="nav-label-full">{full}</span></> : label}</a>
          ))}
        </div>
        <Link className="lang" href={`/${other}`} aria-label="Switch language">{other.toUpperCase()}</Link>
        <button className="burger" aria-label={lang === "es" ? "Abrir menú" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
      </div>
    </nav>
  );
}
