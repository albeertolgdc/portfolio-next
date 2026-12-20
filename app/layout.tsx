import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Alberto López | Technical UI Artist", description: "Portfolio de Alberto López, Technical UI Artist & Developer." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="es"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700&family=Syne:wght@700&display=swap" rel="stylesheet" /></head><body>{children}</body></html>);
}
