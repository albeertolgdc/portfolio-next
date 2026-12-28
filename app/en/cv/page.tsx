import type { Metadata } from "next";
import Cv from "@/components/Cv";
export const metadata: Metadata = { title: "CV | Alberto López", description: "English CV of Alberto López, Technical UI Artist.", openGraph: { title: "CV | Alberto López", description: "English CV of Alberto López, Technical UI Artist.", images: ["/og.svg"] }, twitter: { card: "summary_large_image", title: "CV | Alberto López", description: "English CV of Alberto López, Technical UI Artist.", images: ["/og.svg"] } };
export default function Page(){return <Cv lang="en" />;}
