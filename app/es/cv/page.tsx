import type { Metadata } from "next";
import Cv from "@/components/Cv";
export const metadata: Metadata = { title: "CV | Alberto López", description: "CV de Alberto López, Technical UI Artist." };
export default function Page(){return <Cv lang="es" />;}
