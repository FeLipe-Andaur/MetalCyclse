import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MetalCyclse | Motocicletas",
    template: "%s | MetalCyclse",
  },
  description:
    "Explora las motocicletas de MetalCyclse y consulta sus precios, disponibilidad y especificaciones técnicas.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CL">
      <body data-cards="horizontal">
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
