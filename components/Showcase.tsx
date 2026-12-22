"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/data/content";

/* ---------- Proceso visual: antes/después + flujo + decisiones ---------- */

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
          <svg viewBox="0 0 652 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label={es ? "Wireframe recreado del HUD de la cafetería de Catpuccino" : "Recreated wireframe of Catpuccino's café HUD"}>
            {/* Escena isométrica simplificada: rejilla 30°/-30° (dy/dx = 0,577),
                aristas verticales verticales. Rombo de suelo y volumen levantado
                desde la misma huella: frente (350,345), izquierda (200,258),
                fondo (370,160), derecha (520,247), altura 95. */}
            <rect x="0" y="0" width="652" height="400" fill="#b9c7cf" />
            {/* Suelo: rombo isométrico */}
            <polygon points="330,385 90,247 330,109 570,247" fill="#a7bcc7" stroke="#7d97a5" strokeWidth="2" strokeDasharray="7 5" strokeLinejoin="round" />
            {/* Paredes del bloque (cara izquierda y cara derecha) */}
            <polygon points="200,258 350,345 350,250 200,163" fill="#f6ead6" stroke="#8a6a52" strokeWidth="3" strokeLinejoin="round" />
            <polygon points="350,345 520,247 520,152 350,250" fill="#e5d3b8" stroke="#8a6a52" strokeWidth="3" strokeLinejoin="round" />
            {/* Abertura de la cafetería en la cara derecha, siguiendo el eje isométrico */}
            <polygon points="381,327 489,265 489,207 381,269" fill="#f7d9b0" stroke="#8a6a52" strokeWidth="2" strokeLinejoin="round" />
            <line x1="435" y1="296" x2="435" y2="238" stroke="#8a6a52" strokeWidth="2" />
            {/* Puerta simple en la cara izquierda */}
            <polygon points="255,290 300,316 300,258 255,232" fill="#a9744f" stroke="#7c5236" strokeWidth="2" strokeLinejoin="round" />
            {/* Tejado: losa con el mismo rombo de la huella, levantada 10px */}
            <polygon points="200,163 350,250 350,240 200,153" fill="#b57a56" stroke="#8a6a52" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="350,250 520,152 520,142 350,240" fill="#c98d6b" stroke="#8a6a52" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="200,153 370,55 520,142 350,240" fill="#d9a37e" stroke="#8a6a52" strokeWidth="3" strokeLinejoin="round" />
            {/* Dos mesas redondas: elipses isométricas (ry = rx × 0,577) */}
            <g stroke="#8a6a52" strokeWidth="2">
              <line x1="235" y1="322" x2="235" y2="338" />
              <ellipse cx="235" cy="340" rx="13" ry="7" fill="#d9c3a5" />
              <ellipse cx="235" cy="318" rx="28" ry="16" fill="#fff7ea" />
              <line x1="315" y1="357" x2="315" y2="371" />
              <ellipse cx="315" cy="373" rx="11" ry="6" fill="#d9c3a5" />
              <ellipse cx="315" cy="353" rx="24" ry="14" fill="#fff7ea" />
            </g>
            {/* Máquina gachapón celeste a la derecha de la fachada */}
            <g>
              <rect x="548" y="198" width="44" height="106" rx="10" fill="#a8d8ea" stroke="#4a7d94" strokeWidth="3" />
              <circle cx="570" cy="224" r="17" fill="#eaf7fc" stroke="#4a7d94" strokeWidth="2" />
              <circle cx="563" cy="218" r="5" fill="#f6a8bc" /><circle cx="577" cy="216" r="5" fill="#f9d976" /><circle cx="570" cy="230" r="5" fill="#9fd8b4" />
              <circle cx="570" cy="262" r="9" fill="#fff" stroke="#4a7d94" strokeWidth="2" />
              <rect x="558" y="280" width="24" height="16" rx="4" fill="#7fb8cc" stroke="#4a7d94" strokeWidth="2" />
            </g>
            {/* Gabriel diminuto junto al gachapón */}
            <g stroke="#6b4a3a" strokeWidth="2">
              <path d="M518 312 l-5 -12 M532 312 l5 -12" fill="none" />
              <circle cx="525" cy="322" r="11" fill="#fff3e0" />
              <circle cx="521" cy="321" r="1.8" fill="#6b4a3a" stroke="none" /><circle cx="529" cy="321" r="1.8" fill="#6b4a3a" stroke="none" />
              <path d="M521 328 q4 3 8 0" fill="none" />
              <rect x="517" y="333" width="16" height="15" rx="5" fill="#f6c9d4" />
            </g>
            {/* Barras superiores malva oscuro pegadas a los bordes */}
            <rect x="65" y="16" width="196" height="32" fill="#6e4a5f" stroke="#4e3243" strokeWidth="2" />
            <rect x="8" y="14" width="42" height="40" rx="6" fill="#f2a7bb" stroke="#c97b92" strokeWidth="2" />
            <path d="M18 26 h22 M18 34 h22 M18 42 h22" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
            <rect x="82" y="24" width="26" height="16" rx="3" fill="#cfe8c9" stroke="#5c7a55" strokeWidth="2" />
            <text x="116" y="39" fontSize="19" fontWeight="700" fill="#fff">20</text>
            <circle cx="162" cy="32" r="10" fill="#f9d976" stroke="#c49a2e" strokeWidth="2" />
            <text x="180" y="39" fontSize="19" fontWeight="700" fill="#fff">0</text>
            <rect x="359" y="16" width="293" height="32" fill="#6e4a5f" stroke="#4e3243" strokeWidth="2" />
            <text x="372" y="38" fontSize="16" fontWeight="700" fill="#fff">{es ? "Satisfacción: 100 %" : "Satisfaction: 100 %"}</text>
            <text x="528" y="38" fontSize="16" fontWeight="700" fill="#fff">220 $</text>
            <text x="592" y="38" fontSize="16" fontWeight="700" fill="#fff">07:50h</text>
            {/* Píldora central Día 1 */}
            <rect x="294" y="56" width="64" height="27" rx="13" fill="#ff7a6b" stroke="#d95545" strokeWidth="2" />
            <text x="326" y="75" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">{es ? "Día 1" : "Day 1"}</text>
            {/* Botón trapecial Tienda abajo-izquierda */}
            <polygon points="4,368 74,368 66,398 0,398" fill="#ff7a6b" stroke="#d95545" strokeWidth="2" />
            <text x="36" y="389" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">{es ? "Tienda" : "Shop"}</text>
            {/* Panel beige que entra recortado desde el borde inferior */}
            <g>
              <rect x="472" y="380" width="116" height="44" rx="14" fill="#f3e3c2" stroke="#c9a86a" strokeWidth="2" />
              <circle cx="530" cy="396" r="10" fill="#ff7a6b" stroke="#d95545" strokeWidth="2" />
              <path d="M525 396 h10 M530 391 v10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            </g>
            {/* Forma rosa pálido recortada en el borde derecho */}
            <g>
              <ellipse cx="668" cy="216" rx="62" ry="54" fill="#f9d3dd" stroke="#d99aab" strokeWidth="2" />
              <path d="M618 228 q7 6 14 0" fill="none" stroke="#a85d73" strokeWidth="3" strokeLinecap="round" />
              <circle cx="624" cy="208" r="3" fill="#a85d73" />
            </g>
            {/* Forma rosa con play recortada en el borde izquierdo */}
            <g>
              <ellipse cx="-18" cy="216" rx="58" ry="52" fill="#f9d3dd" stroke="#d99aab" strokeWidth="2" />
              <polygon points="14,202 14,230 38,216" fill="#e56b8c" stroke="#c24e6e" strokeWidth="2" strokeLinejoin="round" />
            </g>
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
      <p className="ba-note">{es ? "Wireframe recreado de la pantalla HUD; el GIF final recorre menú, tienda y pausa." : "Recreated wireframe of the HUD screen; the final GIF cycles through menu, shop and pause."}</p>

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

/* ---------- Proceso MiouPet: flujo de habitaciones + decisiones ---------- */

export function MiouPetProcess({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const flow = es
    ? [
        { room: "Salón", need: "Diversión", desc: "«Lluvia de Comida» con el acelerómetro" },
        { room: "Cocina", need: "Hambre", desc: "arrastrar comida hasta saciarla" },
        { room: "Baño", need: "Higiene", desc: "jabón, ducha y secado soplando al micrófono" },
        { room: "Dormitorio", need: "Sueño", desc: "lámpara para dormir y recuperar energía" },
      ]
    : [
        { room: "Living room", need: "Fun", desc: "«Food Rain» with the accelerometer" },
        { room: "Kitchen", need: "Hunger", desc: "drag food until she's full" },
        { room: "Bathroom", need: "Hygiene", desc: "soap, shower and drying by blowing into the mic" },
        { room: "Bedroom", need: "Sleep", desc: "lamp off to rest and recover energy" },
      ];
  const decisions = es
    ? [
        { title: "El sensor es el mando", body: "En «Lluvia de Comida» no hay botones: inclinas el móvil y la mascota se mueve con el acelerómetro (Input System). Al terminar, los puntos se convierten en croquetas doradas (puntos/10) y la partida deja huella en el resto del juego: sube Diversión, pero bajan Higiene y Hambre. Jugar tiene consecuencias, como cuidar de verdad." },
        { title: "Ranking sin fricción", body: "El Top 10 mundial vive en Firebase Realtime Database y no pide cuenta: tu identidad es el ID único del dispositivo. Antes de escribir, el sistema lee tu récord guardado y solo lo sobrescribe si la nueva puntuación lo supera, así una mala partida nunca borra tu mejor marca." },
        { title: "Persistencia que no se pierde", body: "Monedas, necesidades y récord se guardan localmente y en la nube, para que cerrar la app no reinicie a tu mascota: vuelves y sigue donde la dejaste." },
      ]
    : [
        { title: "The sensor is the controller", body: "«Food Rain» has no buttons: you tilt the phone and the pet moves with the accelerometer (Input System). When the run ends, points become golden kibble (points/10) and the session leaves a mark on the rest of the game: Fun goes up, but Hygiene and Hunger go down. Playing has consequences, like real care." },
        { title: "A leaderboard with no friction", body: "The global Top 10 lives in Firebase Realtime Database and needs no account: your identity is the device's unique ID. Before writing, the system reads your stored record and only overwrites it if the new score beats it, so a bad run never erases your best mark." },
        { title: "Persistence that sticks", body: "Coins, needs and record are saved locally and in the cloud, so closing the app doesn't reset your pet: you come back and she's right where you left her." },
      ];
  return (
    <>
      <h3>{es ? "Mapa de flujo" : "Screen flow map"}</h3>
      <p>{es ? "Cuatro habitaciones, cuatro necesidades que se mueven entre sí:" : "Four rooms, four needs that affect each other:"}</p>
      <ol className="flow" aria-label={es ? "Flujo de habitaciones de MiouPet" : "MiouPet room flow"}>
        {flow.map((step, i) => (
          <li key={step.room} className="flow-step">
            <span className="flow-box flow-box-room">
              <strong>{step.room} — {step.need}</strong>
              <small>{step.desc}</small>
            </span>
            {i < flow.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
          </li>
        ))}
        <li className="flow-return">{es ? "↩ Y todo vuelve al salón, con las barras actualizadas" : "↩ And everything returns to the living room, bars updated"}</li>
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

/* ---------- Accesibilidad demostrada ---------- */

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
