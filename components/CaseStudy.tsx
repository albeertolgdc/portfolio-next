import Link from "next/link";
import { content, type Lang } from "@/data/content";

export default function CaseStudy({ lang }: { lang: Lang }) {
  const t = content[lang];
  const back = lang === "es" ? "← Volver al portfolio" : "← Back to portfolio";
  const process = lang === "es" ? "Proceso" : "Process";
  const processBody = lang === "es"
    ? "Partí de una identidad visual pastel/cartoon y construí un sistema de pantallas consistente: menús, HUD y flujos de gachapón pensados para resolverse con un solo clic. El personaje Gabriel y sus expresiones refuerzan el tono acogedor en cada interacción."
    : "I started from a pastel/cartoon visual identity and built a consistent screen system: menus, HUD and gacha flows designed to resolve in a single click. Gabriel and his expressions reinforce the cozy tone in every interaction.";
  return (
    <main className="case">
      <p><Link href={`/${lang}`}>{back}</Link></p>
      <p className="kicker">Lead UI Artist · Character Design · Mango Studio</p>
      <h1 style={{ fontSize: "3.2rem", margin: "0 0 1rem" }}>Catpuccino</h1>
      <img className="hero-img" src="https://albeertolgdc.github.io/assets/UI.gif" alt="Catpuccino UI flow" />
      <p>{t.catpuccino.desc}</p>
      <h2>{lang === "es" ? "El reto" : "The challenge"}</h2>
      <p>{t.catpuccino.challenge}</p>
      <h2>{process}</h2>
      <p>{processBody}</p>
      <img className="hero-img" src="https://albeertolgdc.github.io/assets/2D/Catpuccino/GabrielGDD.png" alt="Gabriel character design and expressions" />
      <h2>{lang === "es" ? "Aportaciones" : "Contributions"}</h2>
      <ul>{t.catpuccino.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
      <h2>{lang === "es" ? "Resultado" : "Result"}</h2>
      <p>{t.catpuccino.result}</p>
      <div><span className="tag">Unity UI</span><span className="tag">UX Design</span><span className="tag">Clip Studio Paint</span></div>
      <p style={{ marginTop: "2rem" }}><a className="btn" href="https://mangostudiourjc.itch.io/catpuccino" target="_blank" rel="noreferrer">{t.play} ↗</a></p>
    </main>
  );
}
