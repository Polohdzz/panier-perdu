import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Panier Perdu — Récupère les paniers abandonnés",
  description: "Récupère les paniers abandonnés de ta boutique. Deux relances, zéro effort.",
  openGraph: {
    title: "Panier Perdu — Récupère les paniers abandonnés",
    description: "Récupère les paniers abandonnés de ta boutique. Deux relances, zéro effort.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-cream text-[#1A1A1A] font-sans antialiased">{children}</body>
    </html>
  );
}