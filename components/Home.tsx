import Link from "next/link";
import { content, type Lang } from "@/data/content";
import Nav from "@/components/Nav";
import { HeroCanvas, Reveal, BackToTop, Wow, Preloader, Cursor, ScrambleMagnetic } from "@/components/Effects";
import { ModelViewer } from "@/components/Widgets";
import Gallery from "@/components/Gallery";
import ContactForm from "@/components/ContactForm";
import { UiDemo, AccessibilityPanel } from "@/components/Showcase";

export default function Home({ lang }: { lang: Lang }) {
  const t = content[lang];
  const other = lang === "es" ? "en" : "es";
  const caseHref = lang === "es" ? "/es/proyectos/catpuccino" : "/en/projects/catpuccino";
  return (
    <>
      <Nav lang={lang} />
      <Preloader /><Cursor /><Reveal /><Wow /><ScrambleMagnetic />
      <header className="hero"><HeroCanvas />
        <div className="reveal">
          <h1>DIGITAL<br />ALCHEMY</h1>
          <p className="kicker">{t.heroKicker}</p>
          <a className="btn" href="#projects">{t.heroCta}</a>
        </div>
      <figure className="hero-ui"><img src="/assets/UI.gif" alt={lang === "es" ? "Interfaz de Catpuccino en Unity" : "Catpuccino interface in Unity"} /><figcaption>{lang === "es" ? "Catpuccino · UI en Unity" : "Catpuccino · Unity UI"}</figcaption></figure>
      <div className="hero-art" aria-hidden="true"><img src="/assets/2D/Bonnie/conejito.jpg" alt="" /><img src="/assets/2D/Catpuccino/GabrielGDD.png" alt="" /><img src="/assets/2D/mew-hd.jpg" alt="" /><img src="/assets/2D/chicoherido.jpg" alt="" /></div></header>
      <section id="about" data-reveal data-num="01"><div className="container"><div className="about">
        <p className="kicker">{t.aboutKicker}</p>
        <img src="/assets/Foto150x150.png" alt="Alberto López" width={150} height={150} />
        <h2>{t.aboutTitle}{" "}<br /><span style={{ color: "#888" }}>{t.aboutRole}</span></h2>
        <p>{t.aboutBody}</p>
        <p>Madrid, ES · {lang === "es" ? "Esp / Eng" : "Spanish / English"} · URJC</p>
        <p><span className="available"><span className="dot-live" />{lang === "es" ? "Disponible para prácticas" : "Available for internships"}</span></p>
        <p><a className="btn" style={{ borderRadius: 999 }} href="https://www.artstation.com/albeertolgc" target="_blank" rel="noreferrer">ArtStation Portfolio ↗</a></p>
        <p><a href={lang === "es" ? "/assets/docs/CV%20en%20espa%C3%B1ol.pdf" : "/assets/docs/CV%20in%20English.pdf"} target={lang === "es" ? "_blank" : undefined} rel={lang === "es" ? "noreferrer" : undefined} style={{ borderBottom: "1px solid #666", textDecoration: "none", paddingBottom: 4 }}>{lang === "es" ? "Descargar CV completo" : "Download full CV"} →</a></p>
        <a className="btn solid" href="mailto:alberto.lopezgdc@gmail.com">{t.contact}</a>
      </div></div></section>
      <div className="marquee" aria-hidden="true"><div className="marquee-track">{Array.from({length:2}).map((_,k)=>(<span key={k}>UNITY ✦ FIGMA ✦ RIVE ✦ BLENDER ✦ SUBSTANCE PAINTER ✦ C# ✦ FIREBASE ✦ WCAG ✦&nbsp;</span>))}</div></div>
      <section className="manifesto" data-reveal><div className="container"><p className="manifesto-text">{lang === "es" ? "Diseño interfaces que se sienten vivas." : "I design interfaces that feel alive."}</p><p className="signature">— BERTYY</p></div></section>
      <section id="projects" data-reveal data-num="02"><div className="container">
        <h2 style={{ fontSize: "2.6rem" }}>{t.projectsTitle}</h2>
        <div className="grid">
          <article className="card" data-reveal>
            <img src="/assets/UI.gif" alt="Catpuccino UI flow" />
            <h3>Catpuccino</h3>
            <span className="badge">Lead UI Artist</span><span className="badge" style={{ background: "#d63384", color: "#fff" }}>Character Design</span>
            <p>{t.catpuccino.desc}</p><p>{t.catpuccino.challenge}</p><p>{t.catpuccino.result}</p>
            <ul>{t.catpuccino.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
            <div><span className="tag">Unity UI</span><span className="tag">UX Design</span><span className="tag">Clip Studio Paint</span></div>
            <p><Link className="btn" href={caseHref}>{t.caseStudy}</Link></p>
            <p><a href="https://mangostudiourjc.itch.io/catpuccino" target="_blank" rel="noreferrer">{t.play} ↗</a></p>
          </article>
          <article className="card" data-reveal>
            <img src="/assets/MiouPet.gif" alt="MiouPet gameplay" />
            <h3>MiouPet</h3>
            <span className="badge" style={{ background: "#6c757d", color: "#fff" }}>Gameplay Programmer</span><span className="badge" style={{ background: "#dc3545", color: "#fff" }}>Backend Dev</span>
            <p>{t.mioupet.desc}</p>
            <ul>{t.mioupet.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
            <div><span className="tag">Unity</span><span className="tag">Firebase</span><span className="tag">C#</span></div>
            <p><Link className="btn" href={lang === "es" ? "/es/proyectos/mioupet" : "/en/projects/mioupet"}>{t.caseStudy}</Link></p>
            <p><a href="#demo">{lang === "es" ? "▶ Probar la demo jugable de MiouPet" : "▶ Try the playable MiouPet demo"}</a></p>
            <p><a href="https://mangostudiourjc.itch.io/mioupet" target="_blank" rel="noreferrer">{t.download} ↗</a></p>
          </article>
        </div>
      </div></section>
      <section id="demo" data-reveal data-num="03"><div className="container">
        <h2 style={{ fontSize: "2.6rem" }}>{lang === "es" ? "MiouPet jugable, aquí mismo" : "Playable MiouPet, right here"}</h2>
        <UiDemo lang={lang} />
      </div></section>
      <section id="lab" data-reveal data-num="04"><div className="container">
        <h2 style={{ fontSize: "2.6rem" }}>{t.labTitle}</h2><p style={{ color: "var(--muted)" }}>{t.labBody}</p>
        <div className="grid">
          <article className="card" data-reveal><ModelViewer src="/assets/models/TerrenoTexture.glb" alt="Crystal Terrain 3D model" /><h3>Crystal Terrain</h3><div><span className="tag">Blender</span><span className="tag">Substance Painter</span></div></article>
          <article className="card" data-reveal><ModelViewer src="/assets/models/PincelFin.glb" alt="Brush Prop 3D model" /><h3>Brush Prop</h3><div><span className="tag">Blender</span><span className="tag">Substance Painter</span></div></article>
        </div>
      </div></section>
      <section id="concept" data-reveal data-num="05"><div className="container">
        <h2 style={{ fontSize: "2.6rem" }}>{t.conceptTitle}</h2>
        <Gallery lang={lang} />
      </div></section>
      <section id="journey" data-reveal><div className="container">
        <h2>{lang === "es" ? "Mi trayectoria" : "My journey"}</h2>
        <ol className="timeline">
          <li><strong>2022</strong><span>{lang === "es" ? "Empiezo el grado de Diseño y Desarrollo de Videojuegos en la URJC" : "Start my Video Game Design and Development degree at URJC"}</span></li>
          <li><strong>2025</strong><span>{lang === "es" ? "Catpuccino y MiouPet con Mango Studio: UI, personajes, gameplay y backend" : "Catpuccino and MiouPet with Mango Studio: UI, characters, gameplay and backend"}</span></li>
          <li><strong>2026</strong><span>{lang === "es" ? "Último tramo del grado y búsqueda de prácticas como Technical UI Artist" : "Final stage of my degree, seeking an internship as a Technical UI Artist"}</span></li>
        </ol>
      </div></section>
      <section id="skills" data-reveal data-num="06"><div className="container">
        <h2>{lang === "es" ? "Habilidades y herramientas" : "Skills & tools"}</h2>
        <div className="grid">
          <article className="card" data-reveal><h3>UI / UX</h3><p>{lang === "es" ? "Diseño de interfaces de juego, sistemas UI en Unity y accesibilidad WCAG." : "Game interface design, Unity UI systems and WCAG accessibility."}</p><div><span className="tag">Unity UI</span><span className="tag">Figma</span><span className="tag">Rive</span></div></article>
          <article className="card" data-reveal><h3>{lang === "es" ? "Desarrollo" : "Development"}</h3><p>{lang === "es" ? "Gameplay, backend y servicios en la nube para juegos móviles." : "Gameplay, backend and cloud services for mobile games."}</p><div><span className="tag">C#</span><span className="tag">Firebase</span><span className="tag">Git</span></div></article>
          <article className="card" data-reveal><h3>3D & 2D</h3><p>{lang === "es" ? "Modelado, texturizado PBR, concept art y diseño de personajes." : "Modeling, PBR texturing, concept art and character design."}</p><div><span className="tag">Blender</span><span className="tag">Substance Painter</span><span className="tag">Photoshop</span></div></article>
        </div>
        <AccessibilityPanel lang={lang} />
      </div></section>
      <ContactForm lang={lang} />
      <footer><div className="container">
        <p><a href="https://github.com/albeertolgdc" target="_blank" rel="noreferrer">GitHub</a> · <a href="https://www.artstation.com/albeertolgc" target="_blank" rel="noreferrer">ArtStation</a> · <a href="mailto:alberto.lopezgdc@gmail.com">Email</a></p>
        <p>{t.footer}</p>
      </div><div className="big-footer" aria-hidden="true">BERTYY WORKS</div></footer>
      <BackToTop lang={lang} />
    </>
  );
}
