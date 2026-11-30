import type { Metadata } from "next";
import { Archivo, Big_Shoulders } from "next/font/google";
import "./globals.css";

// Titres : lettres d'affiche serrées, comme une enseigne de fête. Texte : grotesque lisible sur téléphone.
const shoulders = Big_Shoulders({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-shoulders" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL("https://soumayaboutique.com"),
  title: {
    default: "Soumaya Boutique, tissus, parfums et accessoires à Dakar",
    template: "%s · Soumaya Boutique",
  },
  description:
    "Wax hollandais, bazin riche, parfums, chaussures et accessoires. Commandez sur WhatsApp, livraison à Dakar et partout au Sénégal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${shoulders.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
