import Link from "next/link";
export default function Cv({ lang }: { lang: "es" | "en" }) {
  const es = lang === "es";
  return (
    <main className="case">
      <p><Link href={`/${lang}`}>{es ? "← Volver al portfolio" : "← Back to portfolio"}</Link></p>
      <p className="kicker">CV · {es ? "Español" : "English"}</p>
      <h1 style={{ fontSize: "3rem", marginBottom: ".5rem" }}>Alberto López</h1>
      <p><strong>Technical UI Artist & Developer</strong> · {es ? "Busco prácticas" : "Seeking an internship"}</p>
      <p>{es ? "Estudiante en el último tramo del grado de Diseño y Desarrollo de Videojuegos en la URJC. Perfil híbrido arte-ingeniería: diseño interfaces y personajes y los implemento directamente en Unity con C#. Enfocado en UX fluida, accesibilidad WCAG y optimización de assets 3D para web." : "Video Game Design and Development student in the final stage of my degree at URJC. Hybrid art-engineering profile: I design interfaces and characters and implement them directly in Unity with C#. Focused on smooth UX, WCAG accessibility and 3D asset optimization for the web."}</p>
      <p>Madrid · <a href="mailto:alberto.lopezgdc@gmail.com">alberto.lopezgdc@gmail.com</a> · <a href="https://portfolio-next-inky-rho.vercel.app">portfolio-next-inky-rho.vercel.app</a> · <a href="https://www.artstation.com/albeertolgc">ArtStation</a> · <a href="https://github.com/albeertolgdc">GitHub</a></p>
      <h2>{es ? "Proyectos" : "Projects"}</h2>
      <p><strong>Catpuccino (2025)</strong> — Lead UI Artist & Character Designer, Mango Studio. {es ? "Diseño e implementación en Unity de más de 20 pantallas de interfaz con identidad pastel; diseño y expresiones del personaje Gabriel; UX de un clic." : "Designed and implemented 20+ Unity interface screens with a pastel identity; character design and expressions for Gabriel; one-click UX."}</p>
      <p><strong>MiouPet (2025)</strong> — Gameplay Programmer & Backend Developer, Mango Studio. {es ? "Control por acelerómetro para físicas de inclinación y ranking mundial en tiempo real con Firebase." : "Accelerometer tilt-physics controls and a real-time global leaderboard with Firebase."}</p>
      <h2>{es ? "Formación" : "Education"}</h2>
      <p>{es ? "Grado en Diseño y Desarrollo de Videojuegos, Universidad Rey Juan Carlos (2022–actualidad, previsto 2027)." : "BSc in Video Game Design and Development, Rey Juan Carlos University (2022–present, expected 2027)."}</p>
      <h2>{es ? "Habilidades" : "Skills"}</h2>
      <p>UI/UX & 2D: Unity UI, Figma, Rive, Photoshop, Clip Studio Paint, WCAG · 3D: Blender, Substance Painter, 3ds Max, {es ? "optimización WebGL" : "WebGL optimization"} · {es ? "Motor y código" : "Engine & code"}: Unity, C#, Firebase, Git</p>
      <h2>{es ? "Idiomas" : "Languages"}</h2>
      <p>{es ? "Español nativo · Inglés avanzado" : "Spanish native · English advanced"}</p>
    </main>
  );
}
