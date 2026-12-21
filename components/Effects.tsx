"use client";
import { useEffect, useRef, useState } from "react";

export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let raf = 0; let w = 0; let h = 0;
    const mouse = { x: -9999, y: -9999 };
    const pts = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * .0006, vy: (Math.random() - .5) * .0006 }));
    const resize = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight; };
    resize(); window.addEventListener("resize", resize);
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    window.addEventListener("pointermove", move);
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const dx = (a.x - b.x) * w, dy = (a.y - b.y) * h, d = Math.hypot(dx, dy);
        if (d < 130) { ctx.strokeStyle = `rgba(255,255,255,${(1 - d / 130) * .22})`; ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h); ctx.stroke(); }
      }
      for (const p of pts) {
        const x = p.x * w, y = p.y * h, dm = Math.hypot(x - mouse.x, y - mouse.y);
        ctx.fillStyle = dm < 140 ? "rgba(255,90,120,.95)" : "rgba(255,255,255,.55)";
        ctx.beginPath(); ctx.arc(x, y, dm < 140 ? 2.6 : 1.6, 0, Math.PI * 2); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}

export function Reveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
    }), { threshold: 0.12 });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return null;
}

export function BackToTop({ lang }: { lang: string }) {
  const [show, setShow] = useState(false);
  const [demoVisible, setDemoVisible] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    window.addEventListener("scroll", on, { passive: true }); on();
    const demo = document.querySelector("#demo, .demo-phone");
    let obs: IntersectionObserver | null = null;
    if (demo) {
      obs = new IntersectionObserver((es) => es.forEach((e) => setDemoVisible(e.isIntersecting)), { threshold: 0.08 });
      obs.observe(demo);
    }
    return () => { window.removeEventListener("scroll", on); obs?.disconnect(); };
  }, []);
  if (!show || demoVisible) return null;
  return <button className="backtop" aria-label={lang === "es" ? "Volver arriba" : "Back to top"} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>;
}

export function Wow() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const glow = document.createElement("div"); glow.className = "cursor-glow"; document.body.appendChild(glow);
    const move = (e: PointerEvent) => { glow.style.transform = `translate(${e.clientX - 220}px,${e.clientY - 220}px)`; };
    window.addEventListener("pointermove", move);
    const hero = document.querySelector<HTMLElement>(".hero h1");
    const onScroll = () => { if (hero) { const y = Math.min(window.scrollY, 600); hero.style.transform = `translateY(${y * 0.25}px) scale(${1 + y / 3000})`; hero.style.letterSpacing = `${y / 220}px`; hero.style.opacity = `${1 - y / 900}`; } };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    const cards = document.querySelectorAll<HTMLElement>(".card");
    const tilt = (e: PointerEvent) => { const c = e.currentTarget as HTMLElement; const r = c.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`; };
    const untilt = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ""; };
    cards.forEach((c) => { c.addEventListener("pointermove", tilt); c.addEventListener("pointerleave", untilt); });
    return () => { glow.remove(); window.removeEventListener("pointermove", move); window.removeEventListener("scroll", onScroll); cards.forEach((c) => { c.removeEventListener("pointermove", tilt); c.removeEventListener("pointerleave", untilt); }); };
  }, []);
  return null;
}

export function Preloader() {
  const [gone, setGone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGone(true), 1100); return () => clearTimeout(t); }, []);
  if (gone) return null;
  return <div className="preloader" aria-hidden="true"><img src="/assets/logo.png" alt="" width={92} height={92} /><span>BERTYY WORKS</span></div>;
}

export function Cursor() {
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches) return;
    const ring = document.createElement("div"); ring.className = "cursor-ring"; document.body.appendChild(ring);
    const move = (e: PointerEvent) => { ring.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%) scale(${(e.target as HTMLElement).closest("a,button") ? 1.9 : 1})`; };
    window.addEventListener("pointermove", move);
    return () => { ring.remove(); window.removeEventListener("pointermove", move); };
  }, []);
  return null;
}

export function ScrambleMagnetic() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$";
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; obs.unobserve(e.target);
      const el = e.target as HTMLElement; const final = el.dataset.text || el.textContent || ""; el.dataset.text = final;
      let frame = 0; const total = 26;
      const iv = setInterval(() => { frame++;
        el.textContent = final.split("").map((c, i) => c === " " || i < (frame / total) * final.length ? c : chars[Math.floor(Math.random() * chars.length)]).join("");
        if (frame >= total) { el.textContent = final; clearInterval(iv); } }, 34);
    }), { threshold: 0.5 });
    document.querySelectorAll("section h2").forEach((h) => obs.observe(h));
    const btns = document.querySelectorAll<HTMLElement>(".btn");
    const mag = (e: PointerEvent) => { const b = e.currentTarget as HTMLElement; const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .32}px)`; };
    const unmag = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ""; };
    btns.forEach((b) => { b.addEventListener("pointermove", mag); b.addEventListener("pointerleave", unmag); });
    return () => { obs.disconnect(); btns.forEach((b) => { b.removeEventListener("pointermove", mag); b.removeEventListener("pointerleave", unmag); }); };
  }, []);
  return null;
}
