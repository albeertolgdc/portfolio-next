"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/data/content";

/* ---------- 1. Demo jugable de MiouPet (recreación web de los sistemas reales) ----------
   Según la memoria del proyecto (DADM_juego3_memoria): 4 habitaciones con flechas
   abajo, 4 necesidades con barras, croquetas doradas del minijuego «Lluvia de
   Comida», cocina con carrusel y regla del 90%, baño en 3 fases, dormitorio con
   lámpara y despertado al salir, tienda de skins Comprar/Equipar/Equipada.
   Comidas, accesorios y precios son ejemplos genéricos de la demo. */

type Room = 0 | 1 | 2 | 3; // Salón, Baño, Dormitorio, Cocina
type Face = "normal" | "eating" | "disgust" | "sleeping" | "foamy" | "wet";

const FOODS = [
  { id: "fish", icon: "🐟", es: "Pescado", en: "Fish", gain: 22 },
  { id: "milk", icon: "🥛", es: "Leche", en: "Milk", gain: 14 },
  { id: "chicken", icon: "🍗", es: "Pollo", en: "Chicken", gain: 26 },
  { id: "cheese", icon: "🧀", es: "Queso", en: "Cheese", gain: 16 },
];

const SKINS = [
  { id: "bow", icon: "🎀", price: 30, es: "Lazo", en: "Bow" },
  { id: "glasses", icon: "🕶️", price: 50, es: "Gafas de sol", en: "Sunglasses" },
  { id: "scarf", icon: "🧣", price: 80, es: "Bufanda", en: "Scarf" },
  { id: "crown", icon: "👑", price: 120, es: "Corona", en: "Crown" },
];

const clamp = (v: number) => Math.min(100, Math.max(0, Math.round(v)));

function Cat({ face, skin, dirty }: { face: Face; skin: string | null; dirty: boolean }) {
  const eyesClosed = face === "sleeping" || face === "eating";
  return (
    <svg className="mp-cat" viewBox="0 0 200 190" role="img" aria-label="MiouPet">
      {/* cola */}
      <path d="M150 150 q45 -6 38 -48" fill="none" stroke="#8a8f98" strokeWidth="15" strokeLinecap="round" />
      {/* cuerpo */}
      <ellipse cx="100" cy="142" rx="52" ry="40" fill="#a7adb8" />
      <ellipse cx="100" cy="150" rx="30" ry="26" fill="#e8ebf0" />
      {/* patas */}
      <ellipse cx="66" cy="178" rx="16" ry="8" fill="#8a8f98" />
      <ellipse cx="134" cy="178" rx="16" ry="8" fill="#8a8f98" />
      {/* orejas */}
      <path d="M52 58 L44 14 L84 34 Z" fill="#a7adb8" />
      <path d="M148 58 L156 14 L116 34 Z" fill="#a7adb8" />
      <path d="M56 48 L52 26 L74 36 Z" fill="#f4b8c9" />
      <path d="M144 48 L148 26 L126 36 Z" fill="#f4b8c9" />
      {/* cabeza */}
      <circle cx="100" cy="76" r="52" fill="#b6bcc7" />
      <path d="M78 30 q6 10 0 18 M100 26 q6 10 0 18 M122 30 q6 10 0 18" stroke="#8a8f98" strokeWidth="5" fill="none" strokeLinecap="round" />
      {dirty && face !== "foamy" && (
        <g fill="#9a7b4f" opacity=".55">
          <circle cx="64" cy="96" r="7" /><circle cx="140" cy="60" r="5" /><circle cx="128" cy="150" r="8" />
        </g>
      )}
      {/* ojos */}
      {eyesClosed ? (
        <path d="M64 74 q10 8 20 0 M116 74 q10 8 20 0" stroke="#333" strokeWidth="4" fill="none" strokeLinecap="round" />
      ) : face === "disgust" ? (
        <path d="M64 68 l20 12 M84 68 l-20 12 M116 68 l20 12 M136 68 l-20 12" stroke="#333" strokeWidth="4" strokeLinecap="round" />
      ) : (
        <g>
          <circle cx="74" cy="74" r="7" fill="#2e7d5b" /><circle cx="126" cy="74" r="7" fill="#2e7d5b" />
          <circle cx="74" cy="74" r="3" fill="#111" /><circle cx="126" cy="74" r="3" fill="#111" />
          <circle cx="76" cy="71" r="1.8" fill="#fff" /><circle cx="128" cy="71" r="1.8" fill="#fff" />
        </g>
      )}
      {/* hocico */}
      <path d="M94 90 h12 l-6 7 Z" fill="#e58aa9" />
      {face === "eating" ? (
        <ellipse cx="100" cy="108" rx="11" ry="9" fill="#7a3b4d" />
      ) : face === "disgust" ? (
        <path d="M86 112 q7 -6 14 0 q7 6 14 0" stroke="#333" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      ) : face === "sleeping" ? (
        <circle cx="100" cy="106" r="4" fill="none" stroke="#333" strokeWidth="3" />
      ) : (
        <path d="M100 97 q0 8 -10 8 M100 97 q0 8 10 8" stroke="#333" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      )}
      <path d="M38 88 h30 M42 100 l26 -4 M162 88 h-30 M158 100 l-26 -4" stroke="#d5d9e0" strokeWidth="3" strokeLinecap="round" />
      <circle cx="58" cy="94" r="8" fill="#f4b8c9" opacity=".7" />
      <circle cx="142" cy="94" r="8" fill="#f4b8c9" opacity=".7" />
      {/* accesorios equipados */}
      {skin === "bow" && <text x="128" y="34" fontSize="34">🎀</text>}
      {skin === "glasses" && <text x="52" y="88" fontSize="52">🕶️</text>}
      {skin === "scarf" && <path d="M58 122 q42 18 84 0 l-4 18 q-38 14 -76 0 Z" fill="#c2185b" />}
      {skin === "crown" && <text x="72" y="30" fontSize="42">👑</text>}
      {/* espuma del baño */}
      {face === "foamy" && (
        <g fill="#ffffff" opacity=".92">
          <circle cx="62" cy="44" r="15" /><circle cx="88" cy="32" r="18" /><circle cx="116" cy="34" r="16" />
          <circle cx="140" cy="48" r="13" /><circle cx="52" cy="78" r="11" /><circle cx="150" cy="84" r="12" />
          <circle cx="76" cy="128" r="13" /><circle cx="124" cy="132" r="14" />
        </g>
      )}
      {face === "wet" && (
        <g stroke="#7ec8e3" strokeWidth="4" strokeLinecap="round">
          <path d="M56 110 v16 M84 122 v16 M118 122 v16 M146 108 v16" />
        </g>
      )}
      {face === "sleeping" && (
        <text x="146" y="52" fontSize="26" fill="#cfd8ff" fontWeight="700">Z z z</text>
      )}
    </svg>
  );
}

type Drop = { id: number; x: number; y: number; icon: string };

export function UiDemo({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const [room, setRoom] = useState<Room>(0);
  const [needs, setNeeds] = useState({ hunger: 55, hygiene: 45, fun: 50, sleep: 60 });
  const [croquetas, setCroquetas] = useState(60);
  const [face, setFace] = useState<Face>("normal");
  const [status, setStatus] = useState("");
  const [foodIdx, setFoodIdx] = useState(0);
  const [bathPhase, setBathPhase] = useState(0); // 0 jabón, 1 ducha, 2 secado
  const [sleeping, setSleeping] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [owned, setOwned] = useState<string[]>([]);
  const [equipped, setEquipped] = useState<string | null>(null);
  const faceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* minijuego Lluvia de Comida */
  const [playing, setPlaying] = useState(false);
  const [drops, setDrops] = useState<Drop[]>([]);
  const [basketX, setBasketX] = useState(50);
  const [points, setPoints] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const gameRef = useRef<{ points: number; basketX: number }>({ points: 0, basketX: 50 });
  const dropId = useRef(0);

  const rooms = es
    ? ["Salón", "Baño", "Dormitorio", "Cocina"]
    : ["Living room", "Bathroom", "Bedroom", "Kitchen"];
  const needLabels = es
    ? { hunger: "Hambre", hygiene: "Higiene", fun: "Diversión", sleep: "Sueño" }
    : { hunger: "Hunger", hygiene: "Hygiene", fun: "Fun", sleep: "Sleep" };
  const needIcons = { hunger: "🍗", hygiene: "🫧", fun: "🎾", sleep: "🌙" };

  const flashFace = (f: Face, ms = 1600) => {
    setFace(f);
    if (faceTimer.current) clearTimeout(faceTimer.current);
    faceTimer.current = setTimeout(() => setFace(sleeping ? "sleeping" : "normal"), ms);
  };

  const goRoom = (next: Room) => {
    if (next === room) return;
    if (sleeping) {
      setSleeping(false);
      setFace("normal");
      setStatus(es ? "Al salir del dormitorio, MiouPet se despierta automáticamente, como en el juego." : "Leaving the bedroom wakes MiouPet automatically, just like in the game.");
    }
    setRoom(next);
  };

  /* dormir: Sueño sube con el tiempo */
  useEffect(() => {
    if (!sleeping) return;
    const id = setInterval(() => {
      setNeeds((n) => {
        if (n.sleep >= 100) {
          setStatus(es ? "Sueño al 100%: MiouPet ha descansado del todo." : "Sleep at 100%: MiouPet is fully rested.");
          return n;
        }
        return { ...n, sleep: clamp(n.sleep + 3) };
      });
    }, 700);
    return () => clearInterval(id);
  }, [sleeping, es]);

  const toggleLamp = () => {
    const next = !sleeping;
    setSleeping(next);
    setFace(next ? "sleeping" : "normal");
    setStatus(next
      ? (es ? "Lámpara apagada: MiouPet duerme y la barra de Sueño se recarga." : "Lamp off: MiouPet sleeps and the Sleep bar refills.")
      : (es ? "Lámpara encendida: MiouPet se despierta." : "Lamp on: MiouPet wakes up."));
  };

  const feed = () => {
    const food = FOODS[foodIdx];
    if (needs.hunger >= 90) {
      flashFace("disgust");
      setStatus(es
        ? `Hambre al ${needs.hunger}% (≥90%): cara de asco y la comida no se consume, como en el juego.`
        : `Hunger at ${needs.hunger}% (≥90%): disgust face and the food is not eaten, just like in the game.`);
      return;
    }
    const next = clamp(needs.hunger + food.gain);
    setNeeds((n) => ({ ...n, hunger: next }));
    flashFace("eating");
    setStatus(es ? `¡Ñam! ${food.es}: Hambre ${needs.hunger}% → ${next}%.` : `Yum! ${food.en}: Hunger ${needs.hunger}% → ${next}%.`);
  };

  const bathStep = () => {
    if (bathPhase === 0) {
      setBathPhase(1); flashFace("foamy", 2600);
      setNeeds((n) => ({ ...n, hygiene: clamp(n.hygiene + 15) }));
      setStatus(es ? "Fase 1, enjabonado: burbujas por todas partes. Ahora toca aclarar con la ducha." : "Phase 1, soaping: bubbles everywhere. Now rinse with the shower.");
    } else if (bathPhase === 1) {
      setBathPhase(2); flashFace("wet", 2600);
      setNeeds((n) => ({ ...n, hygiene: clamp(n.hygiene + 20) }));
      setStatus(es ? "Fase 2, aclarado: sin espuma, pero empapado. En el juego se seca soplando al micrófono; aquí, con el botón Soplar." : "Phase 2, rinsing: foam gone, but soaked. In the game you dry by blowing into the mic; here, with the Blow button.");
    } else {
      setBathPhase(0); flashFace("normal");
      setNeeds((n) => ({ ...n, hygiene: clamp(n.hygiene + 25) }));
      setStatus(es ? "Fase 3, secado: ¡limpio y seco! Higiene recuperada." : "Phase 3, drying: clean and dry! Hygiene restored.");
    }
  };

  const buyOrEquip = (skin: (typeof SKINS)[number]) => {
    if (equipped === skin.id) return;
    if (owned.includes(skin.id)) {
      setEquipped(skin.id);
      setStatus(es ? `${skin.es} equipado.` : `${skin.en} equipped.`);
      return;
    }
    if (croquetas < skin.price) {
      setStatus(es
        ? `Te faltan croquetas doradas: ${skin.es} cuesta ${skin.price} y tienes ${croquetas}. Gana más en Lluvia de Comida, en el Salón.`
        : `Not enough golden croquettes: ${skin.en} costs ${skin.price} and you have ${croquetas}. Earn more in Food Rain, in the living room.`);
      return;
    }
    setCroquetas((c) => c - skin.price);
    setOwned((o) => [...o, skin.id]);
    setEquipped(skin.id);
    setStatus(es ? `Comprado y equipado: ${skin.es}. Te quedan ${croquetas - skin.price} croquetas doradas.` : `Bought and equipped: ${skin.en}. ${croquetas - skin.price} golden croquettes left.`);
  };

  /* Lluvia de Comida: versión web corta (en el juego se mueve con el acelerómetro) */
  const startGame = () => {
    setPoints(0); setDrops([]); setBasketX(50); setTimeLeft(12);
    gameRef.current = { points: 0, basketX: 50 };
    setPlaying(true);
    setStatus(es ? "¡Lluvia de Comida! Mueve la cesta con el dedo, el ratón o las flechas ← → y atrapa la comida." : "Food Rain! Move the basket with touch, mouse or ← → keys and catch the food.");
  };

  useEffect(() => {
    if (!playing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fallStep = reduced ? 2.2 : 3.4;
    const spawn = setInterval(() => {
      dropId.current += 1;
      const icons = ["🐟", "🍗", "🧀", "🥛", "🍤"];
      setDrops((d) => [...d.slice(-14), { id: dropId.current, x: 6 + Math.random() * 88, y: -6, icon: icons[Math.floor(Math.random() * icons.length)] }]);
    }, 650);
    const tick = setInterval(() => {
      setDrops((d) => {
        const next: Drop[] = [];
        for (const drop of d) {
          const y = drop.y + fallStep;
          if (y >= 84) {
            if (Math.abs(drop.x - gameRef.current.basketX) <= 15) {
              gameRef.current.points += 20;
              setPoints(gameRef.current.points);
            }
          } else next.push({ ...drop, y });
        }
        return next;
      });
    }, 50);
    const clock = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    const end = setTimeout(() => {
      setPlaying(false); setDrops([]);
      const pts = gameRef.current.points;
      const earned = Math.ceil(pts / 10);
      setCroquetas((c) => c + earned);
      setNeeds((n) => ({
        ...n,
        fun: clamp(n.fun + pts / 2),
        hygiene: clamp(n.hygiene - 30),
        hunger: clamp(n.hunger - 20),
      }));
      setStatus(es
        ? `Fin de la partida: ${pts} puntos → ${earned} croquetas doradas (puntos/10, como en el juego). Diversión sube; Higiene −30 y Hambre −20, igual que en su GameOver.`
        : `Game over: ${pts} points → ${earned} golden croquettes (points/10, as in the game). Fun goes up; Hygiene −30 and Hunger −20, just like its GameOver.`);
    }, 12000);
    return () => { clearInterval(spawn); clearInterval(tick); clearInterval(clock); clearTimeout(end); };
  }, [playing, es]);

  const moveBasket = (x: number) => {
    const v = Math.min(94, Math.max(6, x));
    gameRef.current.basketX = v;
    setBasketX(v);
  };

  const reset = () => {
    setRoom(0); setNeeds({ hunger: 55, hygiene: 45, fun: 50, sleep: 60 });
    setCroquetas(60); setFace("normal"); setStatus(""); setBathPhase(0);
    setSleeping(false); setShopOpen(false); setOwned([]); setEquipped(null);
    setPlaying(false); setDrops([]); setPoints(0);
  };

  const food = FOODS[foodIdx];
  const bathLabel = [
    es ? "🧽 Enjabonar" : "🧽 Soap up",
    es ? "🚿 Aclarar" : "🚿 Rinse",
    es ? "💨 Soplar (en el juego: micrófono)" : "💨 Blow (in the game: microphone)",
  ][bathPhase];

  return (
    <div className="demo-wrap">
      <div className="mp-phone" role="group" aria-label={es ? "Demo jugable de MiouPet" : "Playable MiouPet demo"}>
        <div className="mp-hud">
          <span className="mp-logo">🐱 MiouPet</span>
          <span className="mp-croquetas" aria-label={es ? `${croquetas} croquetas doradas` : `${croquetas} golden croquettes`}>🟡 {croquetas}</span>
          <button className="mp-shop-btn" onClick={() => setShopOpen((o) => !o)} aria-expanded={shopOpen}>
            🛍️ {es ? "Tienda" : "Shop"}
          </button>
        </div>

        <ul className="mp-needs" aria-label={es ? "Necesidades de MiouPet" : "MiouPet needs"}>
          {(Object.keys(needs) as (keyof typeof needs)[]).map((key) => (
            <li key={key}>
              <span className="mp-need-label">{needIcons[key]} {needLabels[key]}</span>
              <span className="mp-bar" role="progressbar" aria-valuenow={needs[key]} aria-valuemin={0} aria-valuemax={100} aria-label={`${needLabels[key]} ${needs[key]}%`}>
                <span className={`mp-fill mp-fill-${key}${needs[key] < 30 ? " low" : ""}`} style={{ width: `${needs[key]}%` }} />
              </span>
              <span className="mp-need-value">{needs[key]}%</span>
            </li>
          ))}
        </ul>

        {shopOpen ? (
          <div className="mp-shop">
            <h3>{es ? "Tienda de skins" : "Skin shop"}</h3>
            <p>{es ? "Se paga con croquetas doradas, ganadas en Lluvia de Comida." : "Paid with golden croquettes, earned in Food Rain."}</p>
            <ul>
              {SKINS.map((skin) => {
                const isOwned = owned.includes(skin.id);
                const isEquipped = equipped === skin.id;
                return (
                  <li key={skin.id}>
                    <span className="mp-skin-icon" aria-hidden="true">{skin.icon}</span>
                    <span className="mp-skin-name">{es ? skin.es : skin.en}<small>🟡 {skin.price}</small></span>
                    <button
                      className={`mp-btn small${isEquipped ? " equipped" : ""}`}
                      onClick={() => buyOrEquip(skin)}
                      disabled={isEquipped}
                      aria-pressed={isEquipped}
                    >
                      {isEquipped ? (es ? "Equipada" : "Equipped") : isOwned ? (es ? "Equipar" : "Equip") : (es ? "Comprar" : "Buy")}
                    </button>
                  </li>
                );
              })}
            </ul>
            <button className="mp-btn ghost" onClick={() => setShopOpen(false)}>← {es ? "Volver a la casa" : "Back home"}</button>
          </div>
        ) : (
          <>
            <div className={`mp-room mp-room-${room}${sleeping ? " dark" : ""}`}>
              <span className="mp-room-name">{rooms[room]}</span>
              {room === 0 && <span className="mp-prop mp-prop-sofa" aria-hidden="true">🛋️</span>}
              {room === 1 && <span className="mp-prop mp-prop-tub" aria-hidden="true">🛁</span>}
              {room === 2 && (
                <button className="mp-lamp" onClick={toggleLamp} aria-pressed={sleeping} aria-label={es ? "Lámpara: tocar para dormir o despertar" : "Lamp: tap to sleep or wake"}>
                  {sleeping ? "🌑" : "💡"}
                </button>
              )}
              {room === 3 && <span className="mp-prop mp-prop-kitchen" aria-hidden="true">🍳</span>}

              {playing ? (
                <div
                  className="mp-rain"
                  tabIndex={0}
                  role="application"
                  aria-label={es ? "Lluvia de Comida: usa las flechas izquierda y derecha para mover la cesta" : "Food Rain: use left and right arrows to move the basket"}
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    moveBasket(((e.clientX - r.left) / r.width) * 100);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") { e.preventDefault(); moveBasket(gameRef.current.basketX - 8); }
                    if (e.key === "ArrowRight") { e.preventDefault(); moveBasket(gameRef.current.basketX + 8); }
                  }}
                >
                  <span className="mp-rain-hud">{es ? "Puntos" : "Points"}: {points} · ⏱ {Math.max(0, timeLeft)}s</span>
                  {drops.map((d) => (
                    <span key={d.id} className="mp-drop" style={{ left: `${d.x}%`, top: `${d.y}%` }} aria-hidden="true">{d.icon}</span>
                  ))}
                  <span className="mp-basket" style={{ left: `${basketX}%` }} aria-hidden="true">🧺🐱</span>
                </div>
              ) : (
                <div
                  className="mp-pet"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => { e.preventDefault(); if (room === 3) feed(); }}
                >
                  <Cat face={face} skin={equipped} dirty={needs.hygiene < 50} />
                </div>
              )}
            </div>

            <div className="mp-actions">
              {room === 0 && !playing && (
                <>
                  <p>{es ? "Aquí está el minijuego que da croquetas doradas y sube Diversión (en Android se mueve inclinando el móvil)." : "Here is the minigame that earns golden croquettes and raises Fun (on Android you move by tilting the phone)."}</p>
                  <button className="mp-btn primary" onClick={startGame}>🌧️ {es ? "Jugar a Lluvia de Comida (12 s)" : "Play Food Rain (12 s)"}</button>
                </>
              )}
              {room === 0 && playing && (
                <div className="mp-rain-controls">
                  <button className="mp-btn" onClick={() => moveBasket(gameRef.current.basketX - 14)} aria-label={es ? "Mover cesta a la izquierda" : "Move basket left"}>←</button>
                  <span>{es ? "Atrapa la comida que cae" : "Catch the falling food"}</span>
                  <button className="mp-btn" onClick={() => moveBasket(gameRef.current.basketX + 14)} aria-label={es ? "Mover cesta a la derecha" : "Move basket right"}>→</button>
                </div>
              )}
              {room === 1 && (
                <>
                  <p>{es ? "Baño en 3 fases: enjabonado → aclarado → secado, como en el juego." : "Bath in 3 phases: soap → rinse → dry, as in the game."}</p>
                  <button className="mp-btn primary" onClick={bathStep}>{bathLabel}</button>
                </>
              )}
              {room === 2 && (
                <>
                  <p>{sleeping
                    ? (es ? "Durmiendo… la barra de Sueño se recarga. Si cambias de habitación, se despierta." : "Sleeping… the Sleep bar refills. Change rooms and it wakes up.")
                    : (es ? "Toca la lámpara para apagarla y que MiouPet duerma." : "Tap the lamp to turn it off and let MiouPet sleep.")}</p>
                  <button className="mp-btn primary" onClick={toggleLamp}>{sleeping ? (es ? "💡 Encender y despertar" : "💡 Turn on and wake") : (es ? "🌙 Apagar y dormir" : "🌙 Turn off and sleep")}</button>
                </>
              )}
              {room === 3 && (
                <>
                  <div className="mp-carousel">
                    <button className="mp-btn small" onClick={() => setFoodIdx((foodIdx + FOODS.length - 1) % FOODS.length)} aria-label={es ? "Comida anterior" : "Previous food"}>←</button>
                    <span
                      className="mp-food"
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData("text/plain", food.id)}
                      title={es ? "Arrastra la comida hasta MiouPet o pulsa Dar de comer" : "Drag the food to MiouPet or press Feed"}
                    >
                      <span aria-hidden="true">{food.icon}</span> {es ? food.es : food.en}
                    </span>
                    <button className="mp-btn small" onClick={() => setFoodIdx((foodIdx + 1) % FOODS.length)} aria-label={es ? "Comida siguiente" : "Next food"}>→</button>
                  </div>
                  <button className="mp-btn primary" onClick={feed}>{es ? `Dar de comer (+${food.gain} Hambre)` : `Feed (+${food.gain} Hunger)`}</button>
                  <p className="mp-hint-small">{es ? "También puedes arrastrar la comida sobre MiouPet. Con Hambre ≥90% pondrá cara de asco." : "You can also drag the food onto MiouPet. At Hunger ≥90% it will make a disgust face."}</p>
                </>
              )}
            </div>

            <nav className="mp-nav" aria-label={es ? "Habitaciones" : "Rooms"}>
              <span className="mp-nav-arrow">
                {room > 0 && (
                  <button className="mp-btn small" onClick={() => goRoom((room - 1) as Room)} aria-label={es ? `Ir a ${rooms[room - 1]}` : `Go to ${rooms[room - 1]}`}>◀</button>
                )}
              </span>
              <span className="mp-tabs">
                {rooms.map((name, i) => (
                  <button
                    key={name}
                    className={`mp-tab${room === i ? " on" : ""}`}
                    onClick={() => goRoom(i as Room)}
                    aria-current={room === i ? "true" : undefined}
                  >
                    {name}
                  </button>
                ))}
              </span>
              <span className="mp-nav-arrow">
                {room < 3 && (
                  <button className="mp-btn small" onClick={() => goRoom((room + 1) as Room)} aria-label={es ? `Ir a ${rooms[room + 1]}` : `Go to ${rooms[room + 1]}`}>▶</button>
                )}
              </span>
            </nav>
          </>
        )}
      </div>

      <div className="demo-side">
        <p className="demo-hint">👆 {es ? "Pruébala: recorre las 4 habitaciones, cuida las barras y gana croquetas en Lluvia de Comida." : "Try it: walk through the 4 rooms, look after the bars and earn croquettes in Food Rain."}</p>
        <p>{es
          ? "Recreación web de los sistemas reales de MiouPet, el juego Android en Unity donde programé el gameplay y el backend (minijuego con acelerómetro y ranking en Firebase): habitaciones con flechas, necesidades, cocina con la regla del 90%, baño en 3 fases, lámpara para dormir y tienda de skins. Comidas, accesorios y precios son ejemplos de la demo; el secado soplando al micrófono y el acelerómetro se adaptan aquí a botón y puntero/flechas."
          : "A web recreation of MiouPet's real systems, the Android Unity game where I programmed the gameplay and backend (accelerometer minigame and Firebase ranking): rooms with arrows, needs, kitchen with the 90% rule, 3-phase bath, lamp to sleep and a skin shop. Foods, accessories and prices are demo examples; mic-blowing to dry and the accelerometer are adapted here to a button and pointer/keys."}</p>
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
