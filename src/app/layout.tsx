import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Amazing Collection | Box Set Lendário do Homem-Aranha",
  description: "Um box set de colecionador ultra-premium de edição limitada que celebra décadas da história dos quadrinhos mais emblemáticos do Homem-Aranha. Edição oficial de colecionador.",
  keywords: ["Homem-Aranha", "Marvel HQs", "Coleção Premium", "The Amazing Spider-Man", "Box Set de Colecionador"],
  authors: [{ name: "Marvel Studios" }],
  openGraph: {
    title: "The Amazing Collection | Box Set Lendário do Homem-Aranha",
    description: "Um box set de colecionador ultra-premium de edição limitada que celebra décadas da história dos quadrinhos mais emblemáticos do Homem-Aranha.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-spider-black text-spider-white font-inter selection:bg-spider-red selection:text-white">
        {children}
      </body>
    </html>
  );
}
