import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Shell } from "@/components/layout/Shell";
import { Button, Card, Input, Label, SectionTitle } from "@/components/ui";
import { PRICE_RESUME } from "@/data/constants";
import { calcAmount, checkoutResume, formatBRL, isMercadoPagoConfigured } from "@/lib/mercadopago";
import { applyCoupon, getResume } from "@/lib/store";

export function PaymentPage() {
  const { resumeId = "" } = useParams();
  const navigate = useNavigate();
  const resume = getResume(resumeId);
  const [coupon, setCoupon] = useState("");
  const [couponMsg, setCouponMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const amount = useMemo(() => calcAmount(PRICE_RESUME, coupon || undefined), [coupon]);

  if (!resume) {
    return (
      <Shell>
        <div className="mx-auto max-w-lg px-4 py-16 text-center">
          <h1 className="text-2xl font-semibold">Currículo não encontrado</h1>
          <Link to="/criar" className="mt-4 inline-block text-brand">
            Criar novo
          </Link>
        </div>
      </Shell>
    );
  }

  async function pay(simulate: "approved" | "rejected") {
    setLoading(true);
    try {
      const result = await checkoutResume({
        resumeId,
        couponCode: coupon || undefined,
        simulate,
      });
      if (result.payment.status === "approved") {
        navigate(`/sucesso/${resumeId}`);
      } else {
        navigate(`/erro-pagamento/${resumeId}`);
      }
    } finally {
      setLoading(false);
    }
  }

  function onApplyCoupon() {
    const found = applyCoupon(coupon);
    setCouponMsg(
      found
        ? `Cupom ${found.code} aplicado: ${found.discountPercent}% off`
        : "Cupom inválido. Tente JA10, PRIMEIRO20 ou DEMO100",
    );
  }

  return (
    <Shell>
      <div className="mx-auto max-w-xl px-4 py-10 md:px-6">
        <SectionTitle
          title="Pagamento seguro"
          subtitle="Após a aprovação, liberamos a geração do PDF na hora."
        />
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-ink">Currículo profissional PDF</p>
              <p className="text-sm text-muted">{resume.data.fullName}</p>
            </div>
            <p className="text-2xl font-bold text-brand">{formatBRL(amount)}</p>
          </div>

          <div>
            <Label>Cupom de desconto</Label>
            <div className="flex gap-2">
              <Input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Ex: JA10" />
              <Button variant="secondary" onClick={onApplyCoupon}>
                Aplicar
              </Button>
            </div>
            {couponMsg ? <p className="mt-2 text-sm text-muted">{couponMsg}</p> : null}
          </div>

          <div className="rounded-2xl border border-line bg-paper p-4 text-sm text-muted">
            {isMercadoPagoConfigured
              ? "Mercado Pago configurado. Nesta demo o checkout é simulado até existir o endpoint de preferência."
              : "Modo demo: simule o pagamento. Configure VITE_MERCADOPAGO_PUBLIC_KEY para produção."}
          </div>

          <Button variant="cta" className="w-full" disabled={loading} onClick={() => pay("approved")}>
            {loading ? "Processando..." : `Pagar ${formatBRL(amount)} com Mercado Pago`}
          </Button>
          <Button
            variant="secondary"
            className="w-full"
            disabled={loading}
            onClick={() => pay("rejected")}
          >
            Simular pagamento recusado
          </Button>
        </Card>
      </div>
    </Shell>
  );
}
