import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";
export default function Page() { return <CaseStudy lang="es" />; }

export const metadata: Metadata = { title: "Catpuccino | Alberto López", description: "Caso de estudio de UI de Catpuccino: más de 20 pantallas en Unity." };
