"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/data/content";

/* ---------- 1. Demo de UI jugable estilo Catpuccino ---------- */

type Screen = "menu" | "shop" | "gacha" | "result";

const ITEMS = [
  { id: "latte", icon: "☕", price: 30, es: "Latte de fresa", en: "Strawberry latte" },
  { id: "cake", icon: "🍰", price: 45, es: "Tarta de queso", en: "Cheesecake" },
  { id: "plant", icon: "🪴", price: 25, es: "Planta acogedora", en: "Cozy plant" },
  { id: "lamp", icon: "🛋️", price: 60, es: "Lámpara cálida", en: "Warm lamp" },
];

const PRIZES = [
  { icon: "🐱", es: "¡Gabriel barista!", en: "Barista Gabriel!" },
  { icon: "🧁", es: "Cupcake arcoíris", en: "Rainbow cupcake" },
  { icon: "🍩", es: "Dónut de fresa", en: "Strawberry donut" },
  { icon: "🫖", es: "Tetera vintage", en: "Vintage teapot" },
];

export function UiDemo({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const [screen, setScreen] = useState<Screen>("menu");
  const [coins, setCoins] = useState(120);
  const [owned, setOwned] = useState<string[]>([]);
  const [prize, setPrize] = useState<(typeof PRIZES)[number] | null>(null);
  const [status, setStatus] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  const go = (next: Screen) => {
    setScreen(next);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const buy = (item: (typeof ITEMS)[number]) => {
    if (owned.includes(item.id)) return;
    if (coins < item.price) {
      setStatus(es ? "No tienes monedas suficientes. Prueba el gachapón o reinicia la demo." : "Not enough coins. Try the gacha or reset the demo.");
      return;
    }
    setCoins((c) => c - item.price);
    setOwned((o) => [...o, item.id]);
    setStatus(es ? `Comprado: ${item.es}. Te quedan ${coins - item.price} monedas.` : `Bought: ${item.en}. ${coins - item.price} coins left.`);
  };

  const pull = () => {
    if (coins < 50) {
      setStatus(es ? "El gachapón cuesta 50 monedas y no te llegan. Reinicia la demo para seguir probando." : "A gacha pull costs 50 coins and you are short. Reset the demo to keep trying.");
      return;
    }
    setCoins((c) => c - 50);
    const p = PRIZES[Math.floor(Math.random() * PRIZES.length)];
    setPrize(p);
    setStatus(es ? `Resultado del gachapón: ${p.es}` : `Gacha result: ${p.en}`);
    go("result");
  };

  const reset = () => {
    setCoins(120); setOwned([]); setPrize(null); setStatus("");
    go("menu");
  };

  return (
    <div className="demo-wrap">
      <div className="demo-phone" role="group" aria-label={es ? "Demo jugable de interfaz estilo Catpuccino" : "Playable Catpuccino-style interface demo"}>
        <div className="demo-hud">
          <span className="demo-logo">🐾 Catpuccino</span>
          <span className="demo-coins" aria-label={es ? `${coins} monedas` : `${coins} coins`}>🪙 {coins}</span>
        </div>

        {screen === "menu" && (
          <div className="demo-screen" key="menu">
            <img className="demo-gabriel" src="/assets/2D/Catpuccino/GabrielGDD.png" alt="" />
            <h3 ref={headingRef} tabIndex={-1}>{es ? "¡Bienvenido a la cafetería!" : "Welcome to the café!"}</h3>
            <p>{es ? "Todo se resuelve con un solo clic, como en el juego." : "Everything resolves in a single click, just like in the game."}</p>
            <button className="demo-btn primary" onClick={() => go("shop")}>🛍️ {es ? "Tienda" : "Shop"}</button>
            <button className="demo-btn" onClick={() => go("gacha")}>🎰 {es ? "Gachapón" : "Gacha"}</button>
          </div>
        )}

        {screen === "shop" && (
          <div className="demo-screen" key="shop">
            <h3 ref={headingRef} tabIndex={-1}>🛍️ {es ? "Tienda" : "Shop"}</h3>
            <div className="demo-items">
              {ITEMS.map((item) => {
                const has = owned.includes(item.id);
                return (
                  <button key={item.id} className={`demo-item${has ? " owned" : ""}`} onClick={() => buy(item)} aria-pressed={has}>
                    <span className="demo-item-icon" aria-hidden="true">{item.icon}</span>
                    <span>{es ? item.es : item.en}</span>
                    <span className="demo-price">{has ? (es ? "✓ Tuyo" : "✓ Owned") : `🪙 ${item.price}`}</span>
                  </button>
                );
              })}
            </div>
            <button className="demo-btn ghost" onClick={() => go("menu")}>← {es ? "Volver" : "Back"}</button>
          </div>
        )}

        {screen === "gacha" && (
          <div className="demo-screen" key="gacha">
            <h3 ref={headingRef} tabIndex={-1}>🎰 {es ? "Gachapón" : "Gacha"}</h3>
            <div className="demo-capsule" aria-hidden="true">🔮</div>
            <p>{es ? "Una tirada, un premio. Sin menús intermedios." : "One pull, one prize. No intermediate menus."}</p>
            <button className="demo-btn primary" onClick={pull}>{es ? "Tirar" : "Pull"} · 🪙 50</button>
            <button className="demo-btn ghost" onClick={() => go("menu")}>← {es ? "Volver" : "Back"}</button>
          </div>
        )}

        {screen === "result" && prize && (
          <div className="demo-screen" key="result">
            <h3 ref={headingRef} tabIndex={-1}>{es ? "¡Premio!" : "Prize!"}</h3>
            <div className="demo-prize" aria-hidden="true">{prize.icon}</div>
            <p className="demo-prize-name">{es ? prize.es : prize.en}</p>
            <button className="demo-btn primary" onClick={() => go("gacha")}>{es ? "Tirar otra vez" : "Pull again"}</button>
            <button className="demo-btn ghost" onClick={() => go("menu")}>← {es ? "Menú principal" : "Main menu"}</button>
          </div>
        )}
      </div>

      <div className="demo-side">
        <p className="demo-hint">👆 {es ? "Pruébala: toca los botones, compra en la tienda y tira del gachapón." : "Try it: tap the buttons, buy in the shop and pull the gacha."}</p>
        <p>{es
          ? "Es una recreación en código web del sistema de menús de Catpuccino: estados hover y pulsado, transiciones entre pantallas y flujos de un solo clic. El original son más de 20 pantallas funcionando en Unity."
          : "A web-code recreation of Catpuccino's menu system: hover and pressed states, screen transitions and one-click flows. The original is 20+ screens running in Unity."}</p>
        <p aria-live="polite" className="demo-status">{status}</p>
        <button className="btn" onClick={reset}>{es ? "Reiniciar demo" : "Reset demo"}</button>
      </div>
    </div>
  );
}

/* ---------- 2. Proceso visual: antes/después + flujo + decisiones ---------- */

export function ProcessVisuals({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const [pos, setPos] = useState(50);
  const baRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromPointer = (clientX: number) => {
    const el = baRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.width === 0) return;
    setPos(Math.min(100, Math.max(0, Math.round(((clientX - r.left) / r.width) * 100))));
  };

  const flow: { es: string; en: string }[] = [
    { es: "Menú principal", en: "Main menu" },
    { es: "HUD de la cafetería", en: "Café HUD" },
    { es: "Tienda", en: "Shop" },
    { es: "Gachapón", en: "Gacha" },
    { es: "Resultado / recompensa", en: "Result / reward" },
  ];

  const decisions = es
    ? [
        { title: "Un solo clic", body: "Cada acción frecuente (comprar, tirar del gachapón, recoger la recompensa) se resuelve en un toque, sin pantallas de confirmación intermedias. La complejidad de gestión queda detrás, no en la interfaz." },
        { title: "Gachapón legible", body: "Precio, botón de tirada y resultado comparten pantalla: el jugador siempre sabe cuánto cuesta y qué ha ganado, sin perder el tono acogedor." },
        { title: "Identidad pastel/cartoon", body: "Paleta pastel, formas redondeadas y a Gabriel con sus expresiones como guía emocional: el sistema de más de 20 pantallas se reconoce como un todo en Unity." },
      ]
    : [
        { title: "One click", body: "Every frequent action (buying, pulling the gacha, collecting the reward) resolves in a single tap, with no intermediate confirmation screens. Management complexity stays behind the interface, not in it." },
        { title: "Readable gacha", body: "Price, pull button and result share one screen: the player always knows what it costs and what they won, without losing the cozy tone." },
        { title: "Pastel/cartoon identity", body: "Pastel palette, rounded shapes and Gabriel's expressions as an emotional guide: the 20+ screen system reads as one whole in Unity." },
      ];

  return (
    <>
      <h3>{es ? "Del wireframe a la pantalla final" : "From wireframe to final screen"}</h3>
      <p>{es ? "Mueve el deslizador para comparar la estructura (wireframe recreado) con la interfaz final de Catpuccino." : "Move the slider to compare the structure (recreated wireframe) with Catpuccino's final interface."}</p>
      <div
        className="ba"
        ref={baRef}
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); updateFromPointer(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) updateFromPointer(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <img className="ba-after" src="/assets/UI.gif" alt={es ? "Interfaz final de Catpuccino" : "Catpuccino final interface"} draggable={false} />
        <div className="ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} aria-hidden="true">
          <svg viewBox="0 0 640 400" preserveAspectRatio="none">
            <rect x="0" y="0" width="640" height="400" fill="#f4f4f4" />
            {/* HUD superior: logo, título y monedas */}
            <rect x="0" y="0" width="640" height="64" fill="#e8e8e8" stroke="#888" strokeWidth="3" />
            <circle cx="42" cy="32" r="17" fill="none" stroke="#888" strokeWidth="3" />
            <rect x="72" y="22" width="170" height="20" fill="#bbb" />
            <rect x="72" y="46" width="110" height="9" fill="#ccc" />
            <rect x="330" y="18" width="120" height="28" rx="14" fill="#fff" stroke="#888" strokeWidth="3" />
            <circle cx="352" cy="32" r="9" fill="#ddd" stroke="#888" strokeWidth="2" />
            <rect x="370" y="26" width="62" height="12" fill="#bbb" />
            <rect x="470" y="18" width="64" height="28" rx="14" fill="#fff" stroke="#888" strokeWidth="3" />
            <circle cx="502" cy="32" r="9" fill="none" stroke="#888" strokeWidth="3" />
            <rect x="552" y="18" width="64" height="28" rx="14" fill="#fff" stroke="#888" strokeWidth="3" />
            <rect x="572" y="27" width="24" height="10" fill="#bbb" />
            {/* Zona central: cafetería con barra, mesas y personaje */}
            <rect x="24" y="84" width="392" height="232" fill="none" stroke="#888" strokeWidth="3" />
            <rect x="44" y="104" width="352" height="34" fill="#ddd" stroke="#aaa" strokeWidth="2" />
            <rect x="60" y="116" width="120" height="10" fill="#aaa" />
            <circle cx="120" cy="205" r="34" fill="none" stroke="#aaa" strokeWidth="3" />
            <circle cx="120" cy="205" r="12" fill="#ccc" />
            <circle cx="250" cy="205" r="34" fill="none" stroke="#aaa" strokeWidth="3" />
            <circle cx="250" cy="205" r="12" fill="#ccc" />
            <circle cx="355" cy="200" r="26" fill="#ddd" stroke="#888" strokeWidth="3" />
            <path d="M340 182 l-8 -16 M370 182 l8 -16" stroke="#888" strokeWidth="3" fill="none" />
            <circle cx="346" cy="198" r="3.5" fill="#888" />
            <circle cx="364" cy="198" r="3.5" fill="#888" />
            <rect x="330" y="232" width="50" height="44" rx="10" fill="none" stroke="#888" strokeWidth="3" />
            <rect x="44" y="278" width="200" height="12" fill="#ccc" />
            <rect x="44" y="296" width="140" height="9" fill="#ddd" />
            {/* Panel lateral: tienda y gachapón */}
            <rect x="436" y="84" width="180" height="104" rx="16" fill="#fff" stroke="#888" strokeWidth="3" />
            <circle cx="472" cy="120" r="16" fill="none" stroke="#888" strokeWidth="3" />
            <rect x="498" y="110" width="92" height="14" fill="#bbb" />
            <rect x="498" y="132" width="64" height="10" fill="#ccc" />
            <rect x="456" y="152" width="140" height="22" rx="11" fill="#ddd" stroke="#888" strokeWidth="2" />
            <rect x="436" y="204" width="180" height="112" rx="16" fill="#fff" stroke="#888" strokeWidth="3" />
            <circle cx="526" cy="244" r="22" fill="none" stroke="#888" strokeWidth="3" />
            <circle cx="518" cy="238" r="5" fill="#ccc" />
            <rect x="466" y="280" width="120" height="24" rx="12" fill="#bbb" stroke="#888" strokeWidth="2" />
            {/* Barra inferior de botones */}
            <rect x="24" y="332" width="592" height="48" rx="14" fill="#e8e8e8" stroke="#888" strokeWidth="3" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x={44 + i * 148} y="342" width="128" height="28" rx="14" fill={i === 0 ? "#bbb" : "#fff"} stroke="#888" strokeWidth="2" />
                <circle cx={70 + i * 148} cy="356" r="7" fill="none" stroke="#888" strokeWidth="2" />
                <rect x={86 + i * 148} y="350" width="62" height="11" fill="#aaa" />
              </g>
            ))}
          </svg>
        </div>
        <span className="ba-label ba-label-before" style={{ opacity: pos <= 12 ? 0 : 1 }} aria-hidden={pos <= 12}>Wireframe</span>
        <span className="ba-label ba-label-after" style={{ opacity: pos >= 88 ? 0 : 1 }} aria-hidden={pos >= 88}>{es ? "Final" : "Final"}</span>
        <div className="ba-line" style={{ left: `${pos}%` }} aria-hidden="true" />
        <div className="ba-handle" style={{ left: `${pos}%` }} aria-hidden="true">◀ ▶</div>
        <input
          className="ba-range"
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={es ? "Comparar wireframe y pantalla final" : "Compare wireframe and final screen"}
          aria-valuetext={es ? `${pos}% wireframe, ${100 - pos}% final` : `${pos}% wireframe, ${100 - pos}% final`}
        />
      </div>

      <h3>{es ? "Mapa de flujo de pantallas" : "Screen flow map"}</h3>
      <p>{es ? "El recorrido principal del jugador: del menú a la recompensa sin callejones sin salida; todo vuelve al HUD." : "The player's main journey: from menu to reward with no dead ends; everything returns to the HUD."}</p>
      <ol className="flow" aria-label={es ? "Flujo de pantallas de Catpuccino" : "Catpuccino screen flow"}>
        {flow.map((step, i) => (
          <li key={step.en} className="flow-step">
            <span className="flow-box">{es ? step.es : step.en}</span>
            {i < flow.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
          </li>
        ))}
        <li className="flow-return">{es ? "↩ y de vuelta al HUD de la cafetería" : "↩ and back to the café HUD"}</li>
      </ol>

      <h3>{es ? "Decisiones de diseño" : "Design decisions"}</h3>
      <div className="decision-grid">
        {decisions.map((d) => (
          <article key={d.title} className="card decision">
            <h4>{d.title}</h4>
            <p>{d.body}</p>
          </article>
        ))}
      </div>
    </>
  );
}

/* ---------- 3. Accesibilidad demostrada ---------- */

const CONTRAST = [
  { fg: "#5b2a3a", bg: "#ffe9f0", ratio: "9.89:1", es: "Texto sobre fondo pastel", en: "Text on pastel background" },
  { fg: "#ffffff", bg: "#c2185b", ratio: "5.87:1", es: "Botón principal", en: "Primary button" },
  { fg: "#3d2c29", bg: "#fff3d6", ratio: "11.97:1", es: "Texto sobre crema", en: "Text on cream" },
  { fg: "#e0e0e0", bg: "#050505", ratio: "15.44:1", es: "Texto de esta web", en: "This site's text" },
];

export function AccessibilityPanel({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const [contrast, setContrast] = useState(false);
  const [large, setLarge] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  /* Cambiar el tamaño de texto refluye toda la página: anclamos el panel
     a su posición en pantalla para no perder el punto de lectura. */
  const apply = (nextContrast: boolean, nextLarge: boolean) => {
    const panel = panelRef.current;
    const beforeTop = panel ? panel.getBoundingClientRect().top : null;
    setContrast(nextContrast);
    setLarge(nextLarge);
    if (panel && beforeTop !== null) {
      const restore = () => {
        const delta = panel.getBoundingClientRect().top - beforeTop;
        if (Math.abs(delta) > 1) {
          const root = document.documentElement;
          const prev = root.style.scrollBehavior;
          root.style.scrollBehavior = "auto";
          window.scrollBy(0, delta);
          root.style.scrollBehavior = prev;
        }
      };
      requestAnimationFrame(restore);
      setTimeout(restore, 80);
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("a11y-contrast", contrast);
    root.classList.toggle("a11y-large", large);
    try {
      localStorage.setItem("a11y", JSON.stringify({ contrast, large }));
    } catch { /* sin almacenamiento: los conmutadores siguen funcionando en la sesión */ }
  }, [contrast, large]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("a11y") || "null");
      if (saved) { setContrast(!!saved.contrast); setLarge(!!saved.large); }
    } catch { /* primera visita */ }
    return () => {
      document.documentElement.classList.remove("a11y-contrast", "a11y-large");
    };
  }, []);

  return (
    <div className="a11y-panel" ref={panelRef}>
      <h3>{es ? "Accesibilidad, demostrada en esta página" : "Accessibility, demonstrated on this page"}</h3>
      <p>{es
        ? "No solo digo WCAG: pruébalo. Estos conmutadores cambian la página de verdad y puedes deshacerlos cuando quieras."
        : "I don't just say WCAG: try it. These switches change the page for real, and you can undo them anytime."}</p>
      <div className="a11y-switches">
        <button className="a11y-switch" role="switch" aria-checked={contrast} onClick={() => apply(!contrast, large)}>
          <span className={`a11y-track${contrast ? " on" : ""}`} aria-hidden="true"><span className="a11y-thumb" /></span>
          {es ? "Alto contraste" : "High contrast"}
        </button>
        <button className="a11y-switch" role="switch" aria-checked={large} onClick={() => apply(contrast, !large)}>
          <span className={`a11y-track${large ? " on" : ""}`} aria-hidden="true"><span className="a11y-thumb" /></span>
          {es ? "Texto grande" : "Large text"}
        </button>
        {(contrast || large) && (
          <button className="btn" onClick={() => apply(false, false)}>
            {es ? "Restablecer" : "Reset"}
          </button>
        )}
      </div>
      <p className="a11y-note">{es ? "Ratios de contraste de mi paleta (WCAG AA pide 4.5:1 en texto normal):" : "Contrast ratios from my palette (WCAG AA asks for 4.5:1 on body text):"}</p>
      <ul className="contrast-list">
        {CONTRAST.map((c) => (
          <li key={c.ratio} style={{ background: c.bg, color: c.fg }}>
            <span>{es ? c.es : c.en}</span>
            <strong>{c.ratio} ✓ AA</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
