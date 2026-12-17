import localFont from "next/font/local";
import { Archivo_Narrow, Barlow, Gothic_A1, Kapakana } from "next/font/google";

export const numberTypewriter = localFont({
  src: "../components/fonts/number_typewriter.ttf",
  variable: "--font-number-typewriter",
  display: "swap",
});

export const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  variable: "--font-archivo-narrow",
  display: "swap",
});

export const gothicA1 = Gothic_A1({
  subsets: ["latin", "korean"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-gothic-a1",
  display: "swap",
});

export const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-barlow",
  display: "swap",
});

export const kapakana = Kapakana({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-kapakana",
  display: "swap",
  // Kapakana is not in Next.js precalculated fallback metrics; skip to avoid dev warnings.
  adjustFontFallback: false,
  fallback: ["cursive"],
});
