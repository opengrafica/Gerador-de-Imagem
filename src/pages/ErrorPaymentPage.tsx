import { Link, useParams } from "react-router-dom";
import { Shell } from "@/components/layout/Shell";
import { Button } from "@/components/ui";

export function ErrorPaymentPage() {
  const { resumeId = "" } = useParams();

  return (
    <Shell>
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">
          Pagamento não aprovado
        </h1>
        <p className="mt-3 text-muted">
          Não conseguimos confirmar seu pagamento. Tente novamente ou use outro método.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to={`/pagamento/${resumeId}`}>
            <Button variant="cta">Tentar novamente</Button>
          </Link>
          <Link to="/">
            <Button variant="secondary">Voltar ao início</Button>
          </Link>
        </div>
      </div>
    </Shell>
  );
}
