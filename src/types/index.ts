export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export type Education = {
  institution: string;
  course: string;
  period: string;
};

export type ResumeFormData = {
  fullName: string;
  birthDate: string;
  phone: string;
  email: string;
  city: string;
  objective: string;
  experiences: Experience[];
  education: Education[];
  courses: string;
  skills: string;
  languages: string;
  summary?: string;
};

export type TemplateId =
  | "moderno"
  | "classico"
  | "executivo"
  | "minimalista"
  | "azul"
  | "preto"
  | "criativo"
  | "jovem-aprendiz"
  | "primeiro-emprego"
  | "corporativo";

export type PaymentStatus = "pending" | "approved" | "rejected" | "cancelled";

export type ResumeRecord = {
  id: string;
  userId: string;
  data: ResumeFormData;
  templateId: TemplateId;
  paid: boolean;
  createdAt: string;
  updatedAt: string;
};

export type PaymentRecord = {
  id: string;
  userId: string;
  resumeId: string;
  amount: number;
  status: PaymentStatus;
  product: "resume" | "cover_letter" | "linkedin" | "complete_pack";
  couponCode?: string;
  createdAt: string;
};

export type UserRecord = {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  createdAt: string;
  affiliateCode?: string;
  referredBy?: string;
};

export type Coupon = {
  code: string;
  discountPercent: number;
  active: boolean;
};

export type UpsellOffer = {
  id: "cover_letter" | "linkedin" | "complete_pack";
  title: string;
  description: string;
  price: number;
};

export type AnalyticsSnapshot = {
  totalUsers: number;
  totalSales: number;
  monthlyRevenue: number;
  resumesGenerated: number;
  conversionRate: number;
  payments: PaymentRecord[];
  salesByDay: { day: string; sales: number; revenue: number }[];
};
