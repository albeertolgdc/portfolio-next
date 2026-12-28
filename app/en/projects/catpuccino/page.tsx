import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";
export default function Page() { return <CaseStudy lang="en" />; }

export const metadata: Metadata = { title: "Catpuccino | Alberto López", description: "Catpuccino UI case study: 20+ screens in Unity.", openGraph: { title: "Catpuccino | Alberto López", description: "Catpuccino UI case study: 20+ screens in Unity.", images: ["/og.svg"] }, twitter: { card: "summary_large_image", title: "Catpuccino | Alberto López", description: "Catpuccino UI case study: 20+ screens in Unity.", images: ["/og.svg"] } };
