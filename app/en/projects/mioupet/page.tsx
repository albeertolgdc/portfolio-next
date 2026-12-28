import type { Metadata } from "next";
import { MiouPetCase } from "@/components/CaseStudy";
export const metadata: Metadata = { title: "MiouPet | Alberto López", description: "MiouPet case study: accelerometer gameplay and Firebase ranking.", openGraph: { title: "MiouPet | Alberto López", description: "MiouPet case study: accelerometer gameplay and Firebase ranking.", images: ["/og.svg"] }, twitter: { card: "summary_large_image", title: "MiouPet | Alberto López", description: "MiouPet case study: accelerometer gameplay and Firebase ranking.", images: ["/og.svg"] } };
export default function Page() { return <MiouPetCase lang="en" />; }
