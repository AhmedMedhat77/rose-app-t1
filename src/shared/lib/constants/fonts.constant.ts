import {
  Geist_Mono,
  Sarabun,
  Tajawal,
  Monsieur_La_Doulaise,
  Great_Vibes,
  Aref_Ruqaa,
} from "next/font/google";

export const sarabun = Sarabun({
  variable: "--font-sarabun",
  subsets: ["latin"],
  // Only weights used in the UI (font-normal/medium/semibold/bold). Each weight is a preloaded file.
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  // Tajawal has no 600; font-semibold falls back to 700.
  weight: ["400", "500", "700"],
  display: "swap",
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const monsieur = Monsieur_La_Doulaise({
  variable: "--font-monsieur",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});
export const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});
export const arefRuqaa = Aref_Ruqaa({
  variable: "--font-aref-ruqaa",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});
