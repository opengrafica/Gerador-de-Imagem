import type { Coupon, ResumeFormData, TemplateId, UpsellOffer } from "@/types";

export const PRICE_RESUME = 4.9;
export const APP_NAME = "CurrículoJá";

export const TEMPLATES: {
  id: TemplateId;
  name: string;
  description: string;
  accent: string;
}[] = [
  { id: "moderno", name: "Moderno", description: "Limpo e atual", accent: "#0f766e" },
  { id: "classico", name: "Clássico", description: "Tradicional e sóbrio", accent: "#1e293b" },
  { id: "executivo", name: "Executivo", description: "Para cargos sênior", accent: "#0b1f3a" },
  { id: "minimalista", name: "Minimalista", description: "Espaço e tipografia", accent: "#334155" },
  { id: "azul", name: "Azul", description: "Corporativo azul", accent: "#1d4ed8" },
  { id: "preto", name: "Preto", description: "Alto contraste", accent: "#111827" },
  { id: "criativo", name: "Criativo", description: "Destaque visual", accent: "#c2410c" },
  { id: "jovem-aprendiz", name: "Jovem Aprendiz", description: "Foco em potencial", accent: "#0891b2" },
  { id: "primeiro-emprego", name: "Primeiro Emprego", description: "Sem experiência", accent: "#15803d" },
  { id: "corporativo", name: "Corporativo", description: "Empresas e RH", accent: "#0e7490" },
];

export const UPSELLS: UpsellOffer[] = [
  {
    id: "cover_letter",
    title: "Carta de apresentação",
    description: "Texto pronto para enviar com seu currículo.",
    price: 4.9,
  },
  {
    id: "linkedin",
    title: "Perfil para LinkedIn",
    description: "Headline, sobre e experiência otimizados.",
    price: 9.9,
  },
  {
    id: "complete_pack",
    title: "Pacote Completo",
    description: "Carta + LinkedIn + revisão extra com IA.",
    price: 19.9,
  },
];

export const COUPONS: Coupon[] = [
  { code: "JA10", discountPercent: 10, active: true },
  { code: "PRIMEIRO20", discountPercent: 20, active: true },
  { code: "DEMO100", discountPercent: 100, active: true },
];

export const BENEFITS = [
  "Currículo profissional.",
  "PDF automático.",
  "Compatível com vagas de emprego.",
  "Entrega instantânea.",
  "Mais de 10 modelos disponíveis.",
];

export const EMPTY_RESUME: ResumeFormData = {
  fullName: "",
  birthDate: "",
  phone: "",
  email: "",
  city: "",
  objective: "",
  experiences: [{ company: "", role: "", period: "", description: "" }],
  education: [{ institution: "", course: "", period: "" }],
  courses: "",
  skills: "",
  languages: "",
};

export const DEMO_RESUME: ResumeFormData = {
  fullName: "Ana Clara Mendes",
  birthDate: "1998-05-12",
  phone: "(11) 98888-1234",
  email: "ana.clara@email.com",
  city: "São Paulo, SP",
  objective:
    "Busco oportunidade como assistente administrativo para aplicar organização, atendimento e suporte a equipes.",
  experiences: [
    {
      company: "Loja Horizonte",
      role: "Atendente",
      period: "2022 — 2024",
      description:
        "Atendimento ao cliente, organização de estoque e apoio no fechamento de caixa.",
    },
  ],
  education: [
    {
      institution: "Etec São Paulo",
      course: "Técnico em Administração",
      period: "2020 — 2022",
    },
  ],
  courses: "Excel intermediário, Pacote Office, Atendimento ao cliente",
  skills: "Organização, comunicação, Excel, atendimento, trabalho em equipe",
  languages: "Português (nativo), Inglês (básico)",
  summary:
    "Profissional organizada, com experiência em atendimento e forte interesse em rotinas administrativas.",
};
