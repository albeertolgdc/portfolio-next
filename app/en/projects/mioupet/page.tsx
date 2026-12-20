import type { Metadata } from "next";
import { MiouPetCase } from "@/components/CaseStudy";
export const metadata: Metadata = { title: "MiouPet | Alberto López", description: "MiouPet case study: accelerometer gameplay and Firebase ranking." };
export default function Page() { return <MiouPetCase lang="en" />; }
