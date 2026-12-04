import type { Config } from "tailwindcss";

const GREEN = {50:"#ecf9ef",100:"#d8f3de",200:"#b6e5c1",300:"#89cd9b",400:"#4eac6c",500:"#1f8a4b",600:"#007439",700:"#015d2d",800:"#034721",900:"#033216",950:"#011c0a"};
const NEUTRAL = {50:"#f8f5ef",100:"#eeebe5",200:"#e4e1db",300:"#d0cdc8",400:"#a7a49f",500:"#7d7a75",600:"#605d59",700:"#45423e",800:"#2d2b27",900:"#1d1a16",950:"#0f0d09"};

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // Editorial: köşe yuvarlama ve gölge yok
    borderRadius: { none: "0", sm: "0", DEFAULT: "0", md: "0", lg: "0", xl: "0", "2xl": "0", "3xl": "0", full: "0" },
    boxShadow: { none: "none", sm: "none", DEFAULT: "none", md: "none", lg: "none", xl: "none", "2xl": "none", inner: "none", card: "none", lift: "none" },
    dropShadow: { none: "0 0 #0000", sm: "0 0 #0000", DEFAULT: "0 0 #0000", md: "0 0 #0000", lg: "0 0 #0000", xl: "0 0 #0000", "2xl": "0 0 #0000" },
    extend: {
      fontFamily: {
        sans: ["var(--font-ed-serif)", "Georgia", "serif"],
        display: ["var(--font-ed-display)", "Arial Narrow", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Hallmark Editorial paleti: eski token adları korunup değerleri kâğıt/mürekkep/matbaa yeşiline çevrildi
        canvas: { DEFAULT: "#f7f5f0", alt: "#edebe6" },
        ink: {
          DEFAULT: "#0c0d12",
          soft: "#2a2b31",
          muted: "#615d57",
          faint: "#7d7a75",
        },
        line: { DEFAULT: "#d0cdc9", strong: "#8e8c87" },
        brand: { DEFAULT: "#007439", dark: "#015d2d", light: "#ecf9ef" },
        accent: { DEFAULT: "#007439", dark: "#015d2d", light: "#ecf9ef" },
        night: { DEFAULT: "#0c0d12", soft: "#2a2b31" },
        white: "#f7f5f0",
        // Parlak "yapay zeka" renkleri tek vurgu rengine (yeşil), griler sıcak nötre indirildi
        blue: GREEN, indigo: GREEN, purple: GREEN, violet: GREEN, sky: GREEN, cyan: GREEN,
        emerald: GREEN, teal: GREEN, green: GREEN, pink: GREEN, fuchsia: GREEN,
        gray: NEUTRAL, slate: NEUTRAL, zinc: NEUTRAL,
        // Editorial tema (yalnızca .ed kapsayıcısı içinde tanımlı değişkenler)
        ed: {
          paper: "var(--ed-paper)",
          "paper-2": "var(--ed-paper-2)",
          "paper-3": "var(--ed-paper-3)",
          ink: "var(--ed-ink)",
          "ink-2": "var(--ed-ink-2)",
          muted: "var(--ed-muted)",
          rule: "var(--ed-rule)",
          "rule-2": "var(--ed-rule-2)",
          accent: "var(--ed-accent)",
          "accent-ink": "var(--ed-accent-ink)",
        },
      },
      // Büyük başlıklarda Türkçe noktalı harflerin (İ, Ö, Ü) üst satıra değmemesi için
      // varsayılan 1.0–1.1 satır yükseklikleri gevşetildi.
      fontSize: {
        "3xl": ["1.875rem", { lineHeight: "1.25" }],
        "4xl": ["2.25rem", { lineHeight: "1.2" }],
        "5xl": ["3rem", { lineHeight: "1.16" }],
        "6xl": ["3.75rem", { lineHeight: "1.12" }],
        "7xl": ["4.5rem", { lineHeight: "1.1" }],
        "8xl": ["6rem", { lineHeight: "1.05" }],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        marquee: "marquee 45s linear infinite",
        "marquee-reverse": "marquee 45s linear infinite reverse",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
