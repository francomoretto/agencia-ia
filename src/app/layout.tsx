import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AutoFlow IA — Automatizá tu negocio con Inteligencia Artificial",
  description:
    "Diseñamos e implementamos sistemas de automatización inteligente: bots de WhatsApp, CRM con IA, calificación de leads y operaciones conectadas. Reducí costos hasta un 70%.",
  keywords: [
    "automatización IA",
    "agentes IA",
    "WhatsApp bot",
    "CRM automatizado",
    "agencia automatización",
    "inteligencia artificial negocios",
  ],
  openGraph: {
    title: "AutoFlow IA — Automatizá tu negocio con IA",
    description:
      "Sistemas de automatización inteligente para negocios latinoamericanos. WhatsApp, CRM, leads y operaciones.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-[#060610] text-[#f0f0f8] antialiased">
        {children}
      </body>
    </html>
  );
}
