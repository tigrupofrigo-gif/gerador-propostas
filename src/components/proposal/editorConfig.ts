import type { ThemeId, FontPairId, SectionId } from "../../lib/proposal";

export interface ThemeOption {
  id: ThemeId;
  label: string;
  swatch1: string;
  swatch2: string;
}

export interface FontPairOption {
  id: FontPairId;
  label: string;
  heading: string;
  body: string;
}

export interface SectionOption {
  id: SectionId;
  label: string;
}

export const themes: ThemeOption[] = [
  { id: "dark-gold", label: "Dark Gold", swatch1: "#12141a", swatch2: "#d9a94a" },
  { id: "dark-indigo", label: "Dark Indigo", swatch1: "#10121c", swatch2: "#7075f0" },
  { id: "light-editorial", label: "Light Editorial", swatch1: "#fff", swatch2: "#a37918" },
  { id: "minimal-mono", label: "Minimal Mono", swatch1: "#111", swatch2: "#fff" },
];

export const fontPairs: FontPairOption[] = [
  { id: "modern", label: "Modern", heading: "Space Grotesk", body: "Inter" },
  { id: "editorial", label: "Editorial", heading: "Fraunces", body: "Inter" },
  { id: "classic", label: "Classic", heading: "Playfair Display", body: "Lora" },
  { id: "tech", label: "Tech", heading: "Manrope", body: "Manrope" },
  { id: "minimal", label: "Minimal", heading: "Inter", body: "Inter" },
  { id: "serif-bold", label: "Serif Bold", heading: "DM Serif Display", body: "DM Sans" },
];

export const sectionOrder: SectionOption[] = [
  { id: "diagnostico", label: "Diagnóstico" },
  { id: "metodo", label: "Método" },
  { id: "valuestack", label: "Value Stack" },
  { id: "prova", label: "Prova e Autoridade" },
  { id: "investimento", label: "Investimento" },
  { id: "fechamento", label: "Fechamento" },
];
