import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://krishnayadav.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Krishna Yadav — Founding AI Engineer",
  description:
    "Founding AI Engineer with 4+ years building multi-agent systems, RAG pipelines, and federated learning in production. Published at AAAI, INFOCOM, NeurIPS AI4Science and IEEE ICDM with 600+ citations.",
  keywords: [
    "AI Engineer", "Founding AI Engineer", "Multi-Agent Systems", "RAG",
    "LLM", "Federated Learning", "Machine Learning Engineer", "Krishna Yadav",
  ],
  authors: [{ name: "Krishna Yadav" }],
  openGraph: {
    title: "Krishna Yadav — Founding AI Engineer",
    description:
      "Multi-agent systems, RAG, and federated learning in production. Published at AAAI, INFOCOM, NeurIPS AI4Science and IEEE ICDM with 600+ citations.",
    type: "profile",
    images: ["/krishna.png"],
  },
  twitter: {
    card: "summary",
    title: "Krishna Yadav — Founding AI Engineer",
    description:
      "Multi-agent systems, RAG, and federated learning in production.",
    images: ["/krishna.png"],
  },
};

// Set the theme before first paint so there is no flash of the wrong palette.
const THEME_SCRIPT = `
(function () {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
