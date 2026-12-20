import Link from "next/link";
import { content, type Lang } from "@/data/content";
import Nav from "@/components/Nav";
import { HeroCanvas, Reveal, BackToTop } from "@/components/Effects";
import { ModelViewer, PokemonCarousel } from "@/components/Widgets";

export default function Home({ lang }: { lang: Lang }) {
  const t = content[lang];
  const other = lang === "es" ? "en" : "es";
  const caseHref = lang === "es" ? "/es/proyectos/catpuccino" : "/en/projects/catpuccino";
  return (
    <>
      <Nav lang={lang} />
      <Reveal />
      <header className="hero"><HeroCanvas />
        <div className="reveal">
          <h1>DIGITAL<br />ALCHEMY</h1>
          <p className="kicker">{t.heroKicker}</p>
          <a className="btn" href="#projects">{t.heroCta}</a>
        </div>
      </header>
      <section id="about" data-reveal><div className="container"><div className="about">
        <p className="kicker">{t.aboutKicker}</p>
        <img src="https://albeertolgdc.github.io/assets/Foto150x150.png" alt="Alberto López" width={150} height={150} />
        <h2>{t.aboutTitle}<br /><span style={{ color: "#888" }}>{t.aboutRole}</span></h2>
        <p>{t.aboutBody}</p>
        <p>Madrid, ES · {lang === "es" ? "Esp / Eng" : "Spanish / English"} · URJC</p>
        <p><a className="btn" style={{ borderRadius: 999 }} href="https://www.artstation.com/albeertolgc" target="_blank" rel="noreferrer">ArtStation Portfolio ↗</a></p>
        <p><a href="https://albeertolgdc.github.io/assets/docs/CV_Alberto_Lopez.pdf" target="_blank" rel="noreferrer" style={{ borderBottom: "1px solid #666", textDecoration: "none", paddingBottom: 4 }}>{lang === "es" ? "Descargar CV Completo" : "Download full CV"} →</a></p>
        <a className="btn solid" href="mailto:alberto.lopezgdc@gmail.com">{t.contact}</a>
      </div></div></section>
      <section id="projects" data-reveal><div className="container">
        <h2 style={{ fontSize: "2.6rem" }}>{t.projectsTitle}</h2>
        <div className="grid">
          <article className="card" data-reveal>
            <img src="https://albeertolgdc.github.io/assets/UI.gif" alt="Catpuccino UI flow" />
            <h3>Catpuccino</h3>
            <span className="badge">Lead UI Artist</span><span className="badge" style={{ background: "#d63384", color: "#fff" }}>Character Design</span>
            <p>{t.catpuccino.desc}</p><p>{t.catpuccino.challenge}</p><p>{t.catpuccino.result}</p>
            <ul>{t.catpuccino.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
            <div><span className="tag">Unity UI</span><span className="tag">UX Design</span><span className="tag">Clip Studio Paint</span></div>
            <p><Link className="btn" href={caseHref}>{t.caseStudy}</Link></p>
            <p><a href="https://mangostudiourjc.itch.io/catpuccino" target="_blank" rel="noreferrer">{t.play} ↗</a></p>
          </article>
          <article className="card" data-reveal>
            <img src="https://albeertolgdc.github.io/assets/MiouPet.gif" alt="MiouPet gameplay" />
            <h3>MiouPet</h3>
            <span className="badge" style={{ background: "#6c757d", color: "#fff" }}>Gameplay Programmer</span><span className="badge" style={{ background: "#dc3545", color: "#fff" }}>Backend Dev</span>
            <p>{t.mioupet.desc}</p>
            <ul>{t.mioupet.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
            <div><span className="tag">Unity</span><span className="tag">Firebase</span><span className="tag">C#</span></div>
            <p><a href="https://mangostudiourjc.itch.io/mioupet" target="_blank" rel="noreferrer">{t.download} ↗</a></p>
          </article>
        </div>
      </div></section>
      <section id="lab" data-reveal><div className="container">
        <h2 style={{ fontSize: "2.6rem" }}>{t.labTitle}</h2><p style={{ color: "var(--muted)" }}>{t.labBody}</p>
        <div className="grid">
          <article className="card" data-reveal><ModelViewer src="https://albeertolgdc.github.io/assets/models/TerrenoTexture.glb" alt="Crystal Terrain 3D model" /><h3>Crystal Terrain</h3><div><span className="tag">Blender</span><span className="tag">Substance Painter</span></div></article>
          <article className="card" data-reveal><ModelViewer src="https://albeertolgdc.github.io/assets/models/PincelFin.glb" alt="Brush Prop 3D model" /><h3>Brush Prop</h3><div><span className="tag">Blender</span><span className="tag">Substance Painter</span></div></article>
        </div>
      </div></section>
      <section id="concept" data-reveal><div className="container">
        <h2 style={{ fontSize: "2.6rem" }}>{t.conceptTitle}</h2>
        <div className="gallery">
          <figure><img src="https://albeertolgdc.github.io/assets/2D/Bonnie/conejito.jpg" alt="Bonnie character sheet" /><figcaption>Bonnie — Character Sheet</figcaption></figure>
          <figure><img src="https://albeertolgdc.github.io/assets/2D/Catpuccino/GabrielGDD.png" alt="Gabriel character design and expressions" /><figcaption>Gabriel — Catpuccino</figcaption></figure>
          <PokemonCarousel lang={lang} />
          <figure><img src="https://albeertolgdc.github.io/assets/2D/ForgottenMemories/room%20beauty.jpg" alt="Gracie's bedroom environment design" /><figcaption>Gracie&apos;s Bedroom — Environment Design</figcaption></figure>
          <figure><img src="https://albeertolgdc.github.io/assets/2D/chicoherido.jpg" alt="Dramatic lighting study" /><figcaption>Dramatic Lighting Study</figcaption></figure>
        </div>
      </div></section>
      <footer><div className="container">
        <p><a href="https://github.com/albeertolgdc" target="_blank" rel="noreferrer">GitHub</a> · <a href="https://www.artstation.com/albeertolgc" target="_blank" rel="noreferrer">ArtStation</a> · <a href="mailto:alberto.lopezgdc@gmail.com">Email</a></p>
        <p>{t.footer}</p>
      </div></footer>
      <BackToTop lang={lang} />
    </>
  );
}
