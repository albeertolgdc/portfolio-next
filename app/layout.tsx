import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
export const metadata: Metadata = { title: "Alberto López | Technical UI Artist", description: "Portfolio de Alberto López, Technical UI Artist & Developer.", openGraph: { title: "Alberto López | Technical UI Artist", description: "UI de videojuegos entre arte e ingeniería.", images: ["https://albeertolgdc.github.io/assets/UI.gif"] }, alternates: { languages: { es: "/es", en: "/en" } } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="es"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700&family=Syne:wght@700&display=swap" rel="stylesheet" /></head><body>{children}<Analytics /></body></html>);
}
