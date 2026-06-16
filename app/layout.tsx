import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Camino Ninja · El Reto del Renderizado",
  description:
    "Reto práctico de estrategias de renderizado en Next.js: CSR, SSR, SSG e ISR. De Genin a Hokage.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
