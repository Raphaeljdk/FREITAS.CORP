import type { Metadata } from "next";
import { Noto_Serif_JP, Inter } from "next/font/google";
import "./globals.css";

const notoSerif = Noto_Serif_JP({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Freitas.corp — Sites, Sistemas Web Automatizados e Automações em Python",
  description:
    "Transformamos problemas em soluções inteligentes. Sites, sistemas web automatizados e automações em Python para pequenas e micro empresas que querem crescer com tecnologia.",
  keywords: [
    "Freitas.corp",
    "desenvolvimento de software",
    "sites web",
    "sistemas web automatizados",
    "automação Python",
    "pequenas empresas",
    "tecnologia",
  ],
  authors: [{ name: "Raphael Freitas dos Santos" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='12' fill='%23CC0000'/><text x='50' y='72' font-family='Arial,sans-serif' font-size='64' font-weight='bold' fill='white' text-anchor='middle'>F</text></svg>",
  },
  openGraph: {
    title: "Freitas.corp — Sites, Sistemas Web Automatizados e Automações em Python",
    description:
      "Transformamos problemas em soluções inteligentes. Sites, sistemas web automatizados e automações para pequenas empresas.",
    siteName: "Freitas.corp",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freitas.corp — Soluções em Software",
    description:
      "Sites, sistemas web automatizados e automações em Python para pequenas e micro empresas.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preload" href="https://unpkg.com/lucide@latest" as="script" />
      </head>
      <body
        className={`${notoSerif.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}