import { Bricolage_Grotesque, Source_Serif_4 } from "next/font/google";

// Editorial tema (Hallmark): dar ve kalın grotesk başlıklar + serif metin.
export const edDisplay = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz", "wdth"],
  variable: "--font-ed-display",
  display: "swap",
});

export const edSerif = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-ed-serif",
  display: "swap",
});

export const edFontVars = `${edDisplay.variable} ${edSerif.variable}`;
