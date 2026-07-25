import { PRICE_RESUME } from "@/data/constants";
import { applyCoupon, createPayment } from "@/lib/store";

const MP_PUBLIC = import.meta.env.VITE_MERCADOPAGO_PUBLIC_KEY as string | undefined;

export const isMercadoPagoConfigured = Boolean(
  MP_PUBLIC && !MP_PUBLIC.includes("your-") && !MP_PUBLIC.includes("TEST-xxxx"),
);

export function calcAmount(base: number, couponCode?: string) {
  if (!couponCode) return base;
  const coupon = applyCoupon(couponCode);
  if (!coupon) return base;
  return Number((base * (1 - coupon.discountPercent / 100)).toFixed(2));
}

export async function checkoutResume(input: {
  resumeId: string;
  couponCode?: string;
  simulate?: "approved" | "rejected";
}) {
  const amount = calcAmount(PRICE_RESUME, input.couponCode);

  // Em produção: criar preferência no backend com Access Token do Mercado Pago.
  // No frontend usamos a public key apenas para Brick/Checkout Pro.
  if (isMercadoPagoConfigured && input.simulate !== "approved" && input.simulate !== "rejected") {
    // Fallback demo seguro até existir endpoint serverless de preferência.
  }

  const payment = createPayment({
    resumeId: input.resumeId,
    amount,
    product: "resume",
    couponCode: input.couponCode,
    simulate: input.simulate ?? "approved",
  });

  return {
    payment,
    checkoutUrl: null as string | null,
    mode: isMercadoPagoConfigured ? ("mercadopago-ready" as const) : ("demo" as const),
  };
}

export async function checkoutUpsell(input: {
  resumeId: string;
  product: "cover_letter" | "linkedin" | "complete_pack";
  amount: number;
}) {
  return createPayment({
    resumeId: input.resumeId,
    amount: input.amount,
    product: input.product,
    simulate: "approved",
  });
}

export function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
