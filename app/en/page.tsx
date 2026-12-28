import type { Metadata } from "next";
import Home from "@/components/Home";
export default function Page() { return <Home lang="en" />; }

export const metadata: Metadata = { title: "Alberto López | Technical UI Artist", description: "Alberto López portfolio: game UI, Catpuccino and MiouPet case studies.", openGraph: { title: "Alberto López | Technical UI Artist", description: "Alberto López portfolio: game UI, Catpuccino and MiouPet case studies.", images: ["/og.svg"] }, twitter: { card: "summary_large_image", title: "Alberto López | Technical UI Artist", description: "Alberto López portfolio: game UI, Catpuccino and MiouPet case studies.", images: ["/og.svg"] } };
