import type { Metadata } from "next";
import Home from "@/components/Home";
export default function Page() { return <Home lang="es" />; }

export const metadata: Metadata = { title: "Alberto López | Technical UI Artist", description: "Portfolio de Alberto López: UI de videojuegos, caso de estudio Catpuccino y MiouPet.", openGraph: { title: "Alberto López | Technical UI Artist", description: "Portfolio de Alberto López: UI de videojuegos, caso de estudio Catpuccino y MiouPet.", images: ["/og.svg"] }, twitter: { card: "summary_large_image", title: "Alberto López | Technical UI Artist", description: "Portfolio de Alberto López: UI de videojuegos, caso de estudio Catpuccino y MiouPet.", images: ["/og.svg"] } };
