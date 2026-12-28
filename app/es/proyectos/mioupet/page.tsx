import type { Metadata } from "next";
import { MiouPetCase } from "@/components/CaseStudy";
export const metadata: Metadata = { title: "MiouPet | Alberto López", description: "Caso de estudio de MiouPet: gameplay con acelerómetro y ranking en Firebase.", openGraph: { title: "MiouPet | Alberto López", description: "Caso de estudio de MiouPet: gameplay con acelerómetro y ranking en Firebase.", images: ["/og.svg"] }, twitter: { card: "summary_large_image", title: "MiouPet | Alberto López", description: "Caso de estudio de MiouPet: gameplay con acelerómetro y ranking en Firebase.", images: ["/og.svg"] } };
export default function Page() { return <MiouPetCase lang="es" />; }
