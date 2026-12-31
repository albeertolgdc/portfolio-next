export type Lang = "es" | "en";

export const content = {
  es: {
    nav: { about: "Sobre mí", projects: "Proyectos UI", lab: "Laboratorio 3D", concept: "Concept & Ilustración", journey: "Trayectoria", skills: "Habilidades", contact: "Contacto", journeyFull: "Mi trayectoria", skillsFull: "Habilidades y herramientas" },
    heroKicker: "Technical UI Artist & Developer • UI Design • 3D Worlds",
    heroCta: "Ver proyectos UI",
    aboutKicker: "La persona detrás del código",
    aboutTitle: "Hola, soy Alberto.",
    aboutRole: "Technical UI Artist & Developer.",
    aboutBody:
      "Me sitúo en la intersección entre el Arte y la Ingeniería. No solo diseño interfaces bonitas, sino que construyo la lógica que las hace funcionar. Obsesionado con la optimización y la búsqueda de nuevos flujos de trabajo que lleven mi arte 2D y 3D al siguiente nivel. Actualmente en el último tramo del grado de Desarrollo de Videojuegos (URJC) y buscando prácticas para aportar valor inmediato.",
    contact: "Contactar para prácticas",
    projectsTitle: "UI & Desarrollo de juegos",
    caseStudy: "Ver caso de estudio",
    play: "Jugar",
    download: "Descargar APK",
    labTitle: "Laboratorio 3D",
    labBody: "Modelado, texturizado y optimización para tiempo real.",
    conceptTitle: "Concept & Ilustración",
    footer: "© 2026. Hecho con código y cafeína.",
    catpuccino: {
      desc: "Simulador de gestión de cafetería «Cozy» con mecánicas de gachapón.",
      challenge: "El reto: adaptar mecánicas de gestión y gachapón a interfaces de un solo clic sin perder el tono acogedor.",
      result: "El resultado: un sistema de más de 20 pantallas con identidad visual pastel/cartoon, funcionando en Unity.",
      contributions: [
        "Diseño integral de +20 pantallas de interfaz (menús, HUD...).",
        "Creación de identidad visual «Pastel/Cartoon» y assets.",
        "Diseño de personaje: Gabriel (concepto y expresiones).",
        "UX: adaptación de mecánicas complejas a interfaces de un solo clic.",
      ],
    },
    mioupet: {
      desc: "Mascota virtual para Android. Desarrollé el núcleo del minijuego de «Lluvia de Comida» y la conectividad online.",
      contributions: [
        "Control por acelerómetro con Input System.",
        "Sistema de ranking mundial en tiempo real con Firebase.",
        "High score persistente en la nube.",
      ],
    },
  },
  en: {
    nav: { about: "About me", projects: "UI Projects", lab: "3D Lab", concept: "Concept & Illustration", journey: "Journey", skills: "Skills", contact: "Contact", journeyFull: "My journey", skillsFull: "Skills & tools" },
    heroKicker: "Technical UI Artist & Developer • UI Design • 3D Worlds",
    heroCta: "View UI projects",
    aboutKicker: "The person behind the code",
    aboutTitle: "Hi, I'm Alberto.",
    aboutRole: "Technical UI Artist & Developer.",
    aboutBody:
      "I sit at the intersection of Art and Engineering. I don't just design pretty interfaces, I build the logic that makes them work. Obsessed with optimization and with finding new workflows that take my 2D and 3D art to the next level. Currently in the final stage of my Video Game Development degree (URJC) and looking for an internship where I can add value from day one.",
    contact: "Contact me for internships",
    projectsTitle: "UI & Game Development",
    caseStudy: "View case study",
    play: "Play",
    download: "Download APK",
    labTitle: "3D Laboratory",
    labBody: "Modeling, texturing and real-time optimization.",
    conceptTitle: "Concept & Illustration",
    footer: "© 2026. Built with code & caffeine.",
    catpuccino: {
      desc: "Cozy café management simulator with gacha mechanics.",
      challenge: "The challenge: adapting management and gacha mechanics to one-click interfaces without losing the cozy tone.",
      result: "The result: a system of 20+ screens with a pastel/cartoon visual identity, running in Unity.",
      contributions: [
        "Full design of 20+ interface screens (menus, HUD...).",
        "Created the «Pastel/Cartoon» visual identity and assets.",
        "Character design: Gabriel (concept and expressions).",
        "UX: adapted complex mechanics to one-click interfaces.",
      ],
    },
    mioupet: {
      desc: "Virtual pet for Android. I built the core of the «Food Rain» minigame and the online connectivity.",
      contributions: [
        "Accelerometer controls with Input System.",
        "Real-time global ranking system with Firebase.",
        "Persistent cloud high score.",
      ],
    },
  },
} as const;
