import { nanoid } from "nanoid";

export type ThemeId = "dark-gold" | "dark-indigo" | "light-editorial" | "minimal-mono";
export type FontPairId = "modern" | "editorial" | "classic" | "tech" | "minimal" | "serif-bold";
export type PayMode = "cartao" | "pix" | "boleto";
export type SectionId =
  | "diagnostico"
  | "metodo"
  | "valuestack"
  | "prova"
  | "investimento"
  | "fechamento";

export interface MethodStep {
  id: string;
  title: string;
}

export interface Milestone {
  id: string;
  title: string;
}

export interface Deliverable {
  id: string;
  title: string;
  desc: string;
  value: number;
  bonus?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  result: string;
  text: string;
}

export interface Section {
  id: SectionId;
  enabled: boolean;
}

export interface Proposal {
  id: string;
  createdAt: string;
  updatedAt: string;
  company: string;
  logoDataUrl?: string;
  accent: string;
  theme: ThemeId;
  fontPair: FontPairId;
  clientName: string;
  clientCompany: string;
  offer: string;
  proposalDate: string;
  validityDays: number;
  consultant: string;
  consultantRole: string;
  sections: Section[];
  coverEyebrow: string;
  coverHeadline: string;
  coverSubtitle: string;
  diagnosisText: string;
  monthlyPainCost: number;
  methodName: string;
  methodIntro: string;
  methodSteps: MethodStep[];
  milestones: Milestone[];
  deliverables: Deliverable[];
  bioText: string;
  bioCredentials: string;
  metricsLine: string;
  testimonials: Testimonial[];
  payMode: PayMode;
  cardInstallment: number;
  cardCount: number;
  pixValue: number;
  pixDiscount: number;
  boletoInstallment: number;
  boletoCount: number;
  guaranteeEnabled: boolean;
  guaranteeText: string;
  urgencyReason: string;
  fullPriceText: string;
  closingMessage: string;
  ctaText: string;
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function addDaysIso(iso: string, days: number): string {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function fmtBRL(n: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(n);
}

export function fmtDateLong(iso: string): string {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
}

export function valueStackSum(p: Proposal): number {
  return p.deliverables.reduce((acc, d) => acc + d.value, 0);
}

export function realPrice(p: Proposal): number {
  switch (p.payMode) {
    case "cartao":
      return p.cardInstallment * p.cardCount;
    case "boleto":
      return p.boletoInstallment * p.boletoCount;
    case "pix":
      return p.pixValue * (1 - p.pixDiscount / 100);
  }
}

export function pricePerDay(p: Proposal): number {
  return realPrice(p) / 365;
}

export function slug(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const uid = () => nanoid(10);

export function emptyProposal(overrides: Partial<Proposal> = {}): Proposal {
  return {
    id: uid(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    company: "",
    accent: "#d9a94a",
    theme: "dark-gold",
    fontPair: "modern",
    clientName: "",
    clientCompany: "",
    offer: "",
    proposalDate: todayIso(),
    validityDays: 15,
    consultant: "",
    consultantRole: "",
    sections: [
      { id: "diagnostico", enabled: true },
      { id: "metodo", enabled: true },
      { id: "valuestack", enabled: true },
      { id: "prova", enabled: true },
      { id: "investimento", enabled: true },
      { id: "fechamento", enabled: true },
    ],
    coverEyebrow: "Proposta Comercial",
    coverHeadline: "",
    coverSubtitle: "",
    diagnosisText: "",
    monthlyPainCost: 0,
    methodName: "",
    methodIntro: "",
    methodSteps: [],
    milestones: [],
    deliverables: [],
    bioText: "",
    bioCredentials: "",
    metricsLine: "",
    testimonials: [],
    payMode: "pix",
    cardInstallment: 0,
    cardCount: 12,
    pixValue: 0,
    pixDiscount: 10,
    boletoInstallment: 0,
    boletoCount: 1,
    guaranteeEnabled: false,
    guaranteeText: "Se em 30 dias você não sentir que o investimento valeu a pena, devolvemos 100% do valor sem perguntas.",
    urgencyReason: "",
    fullPriceText: "",
    closingMessage: "",
    ctaText: "Confirmar proposta",
    ...overrides,
  };
}
