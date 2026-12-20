"use client";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";

declare global {
  namespace React { namespace JSX { interface IntrinsicElements { "model-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & Record<string, unknown>; } } }
}

export function ModelViewer({ src, alt }: { src: string; alt: string }) {
  return (
    <>
      <Script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.3.0/model-viewer.min.js" strategy="lazyOnload" />
      <model-viewer src={src} alt={alt} loading="lazy" camera-controls auto-rotate touch-action="pan-y" style={{ width: "100%", height: 340, background: "#111", borderRadius: 8 }} />
    </>
  );
}

const slides = [
  ["mew-hd.jpg", "Mew concept", "CONCEPT: ORGANIC"], ["pixelmew.jpg", "Mew pixel art", "ASSET: PIXEL ART"],
  ["pip-hd.jpg", "Piplup concept", "CONCEPT: GEOMETRIC"], ["pixelpup.jpg", "Piplup pixel art", "ASSET: PIXEL ART"],
  ["mimi-hd.jpg", "Mimikyu concept", "CONCEPT: COMPLEX"], ["pixelmimi.jpg", "Mimikyu pixel art", "ASSET: PIXEL ART"],
] as const;

export function PokemonCarousel({ lang }: { lang: string }) {
  const [i, setI] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const restart = (pause = 0) => {
    if (timer.current) clearInterval(timer.current);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      timer.current = setInterval(() => setI((v) => (v + 1) % slides.length), 2600 + pause);
  };
  useEffect(() => { restart(); return () => { if (timer.current) clearInterval(timer.current); }; }, []);
  const go = (d: number) => { setI((v) => (v + d + slides.length) % slides.length); restart(6000); };
  
  return (
    <figure className="carousel" data-reveal>
      <div className="carousel-stage">
        {slides.map(([f, a], j) => (
          <img key={f} src={`https://albeertolgdc.github.io/assets/2D/${f}`} alt={j === i ? a : ""} aria-hidden={j !== i} className={j === i ? "slide on" : "slide"} />
        ))}
      </div>
      <button className="carousel-btn prev" aria-label={lang === "es" ? "Anterior" : "Previous"} onClick={() => go(-1)}>‹</button>
      <button className="carousel-btn next" aria-label={lang === "es" ? "Siguiente" : "Next"} onClick={() => go(1)}>›</button>
      <div className="dots">{slides.map((s, j) => <button key={s[0]} aria-label={`${j + 1}`} className={j === i ? "dot on" : "dot"} onClick={() => { setI(j); restart(6000); }} />)}</div>
      <figcaption>{lang === "es" ? "Estudios de estilo: del concepto al pixel art" : "Style studies: from concept to pixel art"}</figcaption>
    </figure>
  );
}
