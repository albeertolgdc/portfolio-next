import type { Metadata } from "next";
import { MiouPetCase } from "@/components/CaseStudy";
export const metadata: Metadata = { title: "MiouPet | Alberto López", description: "Caso de estudio de MiouPet: gameplay con acelerómetro y ranking en Firebase." };
export default function Page() { return <MiouPetCase lang="es" />; }
