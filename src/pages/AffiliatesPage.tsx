import { Shell } from "@/components/layout/Shell";
import { Button, Card, SectionTitle } from "@/components/ui";
import { useAuth } from "@/context/AuthContext";
import { whatsappShareUrl } from "@/lib/pdf";
import { setAffiliateCode } from "@/lib/store";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export function AffiliatesPage() {
  const { user } = useAuth();
  const [params] = useSearchParams();

  useEffect(() => {
    const ref = params.get("ref");
    if (ref) setAffiliateCode(ref);
  }, [params]);

  const code = user?.affiliateCode || "DEMO10";
  const link = `${window.location.origin}/?ref=${code}`;

  return (
    <Shell>
      <div className="mx-auto max-w-2xl px-4 py-10 md:px-6">
        <SectionTitle
          title="Programa de afiliados"
          subtitle="Indique o CurrículoJá e acompanhe conversões no painel."
        />
        <Card className="space-y-4">
          <div>
            <p className="text-sm text-muted">Seu código</p>
            <p className="text-2xl font-bold text-brand">{code}</p>
          </div>
          <div>
            <p className="text-sm text-muted">Link de indicação</p>
            <p className="mt-1 break-all rounded-2xl border border-line bg-paper px-3 py-2 text-sm">
              {link}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              onClick={() => navigator.clipboard.writeText(link)}
            >
              Copiar link
            </Button>
            <Button
              variant="cta"
              onClick={() =>
                window.open(
                  whatsappShareUrl(`Crie seu currículo profissional em 2 minutos: ${link}`),
                  "_blank",
                )
              }
            >
              Compartilhar no WhatsApp
            </Button>
          </div>
          <p className="text-sm text-muted">
            Comissão demo: 30% sobre cada venda aprovada via seu link.
          </p>
        </Card>
      </div>
    </Shell>
  );
}
