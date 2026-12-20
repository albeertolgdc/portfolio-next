"use client";
import { useEffect, useState } from "react";
import { PokemonCarousel } from "@/components/Widgets";

const base = "https://albeertolgdc.github.io/assets/2D/";
const items = [
  { src: `${base}Bonnie/conejito.jpg`, alt: "Bonnie character sheet", caption: "Bonnie — Character Sheet" },
  { src: `${base}Catpuccino/GabrielGDD.png`, alt: "Gabriel character design and expressions", caption: "Gabriel — Catpuccino" },
  { src: `${base}ForgottenMemories/room%20beauty.jpg`, alt: "Gracie's bedroom environment design", caption: "Gracie's Bedroom — Environment Design" },
  { src: `${base}chicoherido.jpg`, alt: "Dramatic lighting study", caption: "Dramatic Lighting Study" },
];

export default function Gallery({ lang }: { lang: string }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (open === null) return;
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((open + 1) % items.length);
      if (e.key === "ArrowLeft") setOpen((open - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open === null ? "" : "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open ]);
  return (
    <>
      <div className="gallery">
        {items.slice(0, 2).map((it, i) => (
          <figure key={it.src}><button className="thumb" onClick={() => setOpen(i)} aria-label={it.caption}><img src={it.src} alt={it.alt} loading="lazy" /></button><figcaption>{it.caption}</figcaption></figure>
        ))}
        <PokemonCarousel lang={lang} />
        {items.slice(2).map((it, j) => (
          <figure key={it.src}><button className="thumb" onClick={() => setOpen(j + 2)} aria-label={it.caption}><img src={it.src} alt={it.alt} loading="lazy" /></button><figcaption>{it.caption}</figcaption></figure>
        ))}
      </div>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={items[open].caption} onClick={() => setOpen(null)}>
          <button className="lightbox-close" aria-label={lang === "es" ? "Cerrar" : "Close"}>×</button>
          <button className="carousel-btn prev" aria-label={lang === "es" ? "Anterior" : "Previous"} onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + items.length) % items.length); }}>‹</button>
          <img src={items[open].src} alt={items[open].alt} onClick={(e) => e.stopPropagation()} />
          <button className="carousel-btn next" aria-label={lang === "es" ? "Siguiente" : "Next"} onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % items.length); }}>›</button>
          <p>{items[open].caption}</p>
        </div>
      )}
    </>
  );
}
