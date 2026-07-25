import { COUPONS, DEMO_RESUME, PRICE_RESUME } from "@/data/constants";
import type {
  AnalyticsSnapshot,
  PaymentRecord,
  ResumeFormData,
  ResumeRecord,
  TemplateId,
  UserRecord,
} from "@/types";

const KEY = "curriculoja.v1";

type Store = {
  sessionUserId: string | null;
  users: UserRecord[];
  resumes: ResumeRecord[];
  payments: PaymentRecord[];
  draft: ResumeFormData | null;
  selectedTemplate: TemplateId;
  affiliateCode: string | null;
};

function id() {
  return crypto.randomUUID();
}

function seed(): Store {
  const adminId = id();
  const userId = id();
  const resumeId = id();
  const now = new Date();

  const users: UserRecord[] = [
    {
      id: adminId,
      email: "admin@curriculoja.com",
      fullName: "Admin CurrículoJá",
      createdAt: now.toISOString(),
      affiliateCode: "ADMIN",
    },
    {
      id: userId,
      email: DEMO_RESUME.email,
      fullName: DEMO_RESUME.fullName,
      phone: DEMO_RESUME.phone,
      createdAt: new Date(now.getTime() - 86400000 * 3).toISOString(),
      affiliateCode: "ANA10",
    },
  ];

  const resumes: ResumeRecord[] = [
    {
      id: resumeId,
      userId,
      data: DEMO_RESUME,
      templateId: "moderno",
      paid: true,
      createdAt: new Date(now.getTime() - 86400000 * 2).toISOString(),
      updatedAt: new Date(now.getTime() - 86400000 * 2).toISOString(),
    },
  ];

  const payments: PaymentRecord[] = Array.from({ length: 12 }).map((_, i) => {
    const day = new Date(now.getTime() - 86400000 * (11 - i));
    return {
      id: id(),
      userId,
      resumeId,
      amount: PRICE_RESUME,
      status: i % 5 === 0 ? "pending" : "approved",
      product: "resume",
      createdAt: day.toISOString(),
    };
  });

  return {
    sessionUserId: null,
    users,
    resumes,
    payments,
    draft: null,
    selectedTemplate: "moderno",
    affiliateCode: null,
  };
}

function read(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const s = seed();
      localStorage.setItem(KEY, JSON.stringify(s));
      return s;
    }
    return JSON.parse(raw) as Store;
  } catch {
    const s = seed();
    localStorage.setItem(KEY, JSON.stringify(s));
    return s;
  }
}

function write(store: Store) {
  localStorage.setItem(KEY, JSON.stringify(store));
  window.dispatchEvent(new Event("curriculoja:update"));
}

export function subscribeStore(cb: () => void) {
  const handler = () => cb();
  window.addEventListener("curriculoja:update", handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener("curriculoja:update", handler);
    window.removeEventListener("storage", handler);
  };
}

export function getStore() {
  return read();
}

export function getSessionUser() {
  const s = read();
  return s.users.find((u) => u.id === s.sessionUserId) ?? null;
}

export function signUp(input: { email: string; fullName: string; phone?: string; password: string }) {
  const s = read();
  const existing = s.users.find((u) => u.email.toLowerCase() === input.email.toLowerCase());
  if (existing) {
    s.sessionUserId = existing.id;
    write(s);
    return existing;
  }
  const user: UserRecord = {
    id: id(),
    email: input.email,
    fullName: input.fullName,
    phone: input.phone,
    createdAt: new Date().toISOString(),
    affiliateCode: input.fullName.split(" ")[0].toUpperCase().slice(0, 6) + Math.floor(Math.random() * 90 + 10),
    referredBy: s.affiliateCode ?? undefined,
  };
  s.users.push(user);
  s.sessionUserId = user.id;
  write(s);
  void input.password;
  return user;
}

export function signIn(email: string, _password: string) {
  const s = read();
  let user = s.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    user = {
      id: id(),
      email,
      fullName: email.split("@")[0],
      createdAt: new Date().toISOString(),
      affiliateCode: "USER" + Math.floor(Math.random() * 900 + 100),
    };
    s.users.push(user);
  }
  s.sessionUserId = user.id;
  write(s);
  return user;
}

export function signOut() {
  const s = read();
  s.sessionUserId = null;
  write(s);
}

export function requestPasswordReset(email: string) {
  return { ok: true, message: `Link de recuperação enviado para ${email} (demo).` };
}

export function saveDraft(data: ResumeFormData) {
  const s = read();
  s.draft = data;
  write(s);
}

export function getDraft() {
  return read().draft;
}

export function setTemplate(templateId: TemplateId) {
  const s = read();
  s.selectedTemplate = templateId;
  write(s);
}

export function getSelectedTemplate() {
  return read().selectedTemplate;
}

export function setAffiliateCode(code: string | null) {
  const s = read();
  s.affiliateCode = code;
  write(s);
}

export function createResume(data: ResumeFormData, templateId: TemplateId) {
  const s = read();
  let user = getSessionUser();
  if (!user) {
    user = signUp({
      email: data.email,
      fullName: data.fullName,
      phone: data.phone,
      password: "demo123",
    });
  }
  const resume: ResumeRecord = {
    id: id(),
    userId: user.id,
    data,
    templateId,
    paid: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  s.resumes.unshift(resume);
  s.draft = data;
  s.selectedTemplate = templateId;
  write(s);
  return resume;
}

export function getResume(id: string) {
  return read().resumes.find((r) => r.id === id) ?? null;
}

export function getMyResumes() {
  const user = getSessionUser();
  if (!user) return [];
  return read().resumes.filter((r) => r.userId === user.id);
}

export function applyCoupon(code: string) {
  return COUPONS.find((c) => c.active && c.code.toUpperCase() === code.trim().toUpperCase()) ?? null;
}

export function createPayment(input: {
  resumeId: string;
  amount: number;
  product: PaymentRecord["product"];
  couponCode?: string;
  simulate?: "approved" | "rejected";
}) {
  const s = read();
  const user = getSessionUser();
  if (!user) throw new Error("Faça login para pagar.");

  const payment: PaymentRecord = {
    id: id(),
    userId: user.id,
    resumeId: input.resumeId,
    amount: input.amount,
    status: input.simulate === "rejected" ? "rejected" : "approved",
    product: input.product,
    couponCode: input.couponCode,
    createdAt: new Date().toISOString(),
  };
  s.payments.unshift(payment);

  if (payment.status === "approved" && input.product === "resume") {
    s.resumes = s.resumes.map((r) =>
      r.id === input.resumeId ? { ...r, paid: true, updatedAt: new Date().toISOString() } : r,
    );
  }
  write(s);
  return payment;
}

export function updateResumeTemplate(resumeId: string, templateId: TemplateId) {
  const s = read();
  s.resumes = s.resumes.map((r) =>
    r.id === resumeId ? { ...r, templateId, updatedAt: new Date().toISOString() } : r,
  );
  s.selectedTemplate = templateId;
  write(s);
}

export function updateResumeData(resumeId: string, data: ResumeFormData) {
  const s = read();
  s.resumes = s.resumes.map((r) =>
    r.id === resumeId ? { ...r, data, updatedAt: new Date().toISOString() } : r,
  );
  write(s);
}

export function getAnalytics(): AnalyticsSnapshot {
  const s = read();
  const approved = s.payments.filter((p) => p.status === "approved");
  const month = new Date().getMonth();
  const year = new Date().getFullYear();
  const monthly = approved.filter((p) => {
    const d = new Date(p.createdAt);
    return d.getMonth() === month && d.getFullYear() === year;
  });
  const resumesGenerated = s.resumes.filter((r) => r.paid).length;
  const conversionRate = s.resumes.length
    ? Math.round((resumesGenerated / s.resumes.length) * 100)
    : 0;

  const salesByDayMap = new Map<string, { sales: number; revenue: number }>();
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
    salesByDayMap.set(key, { sales: 0, revenue: 0 });
  }
  for (const p of approved) {
    const key = new Date(p.createdAt).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
    });
    const curr = salesByDayMap.get(key);
    if (curr) {
      curr.sales += 1;
      curr.revenue += p.amount;
    }
  }

  return {
    totalUsers: s.users.length,
    totalSales: approved.length,
    monthlyRevenue: monthly.reduce((acc, p) => acc + p.amount, 0),
    resumesGenerated,
    conversionRate,
    payments: s.payments.slice(0, 20),
    salesByDay: Array.from(salesByDayMap.entries()).map(([day, v]) => ({ day, ...v })),
  };
}

export function resetDemoStore() {
  localStorage.removeItem(KEY);
  write(seed());
}
