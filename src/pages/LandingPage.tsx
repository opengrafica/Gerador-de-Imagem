import { Link } from "react-router-dom";
import { CheckCircle2, FileText, Sparkles, Zap } from "lucide-react";
import { BENEFITS } from "@/data/constants";
import { Button } from "@/components/ui";
import { Shell } from "@/components/layout/Shell";

export function LandingPage() {
  return (
    <Shell>
      <section className="relative mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-6xl items-center gap-10 px-4 py-10 md:grid-cols-2 md:px-6 md:py-16">
        <div>
          <p className="animate-rise font-[family-name:var(--font-display)] text-5xl font-bold leading-none tracking-tight text-brand md:text-6xl">
            CurrículoJá
          </p>
          <h1 className="animate-rise-delay mt-5 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-ink md:text-4xl">
            Faça seu currículo profissional em 2 minutos.
          </h1>
          <p className="animate-rise-delay-2 mt-4 max-w-md text-lg text-muted">
            Aumente suas chances de conseguir um emprego por apenas R$4,90.
          </p>
          <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
            <Link to="/criar">
              <Button variant="cta" className="px-6 py-3 text-base">
                Criar meu currículo agora
              </Button>
            </Link>
            <a href="#beneficios">
              <Button variant="secondary" className="px-6 py-3 text-base">
                Ver benefícios
              </Button>
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={16} className="text-brand" /> IA Gemini
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText size={16} className="text-brand" /> PDF automático
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap size={16} className="text-brand" /> Entrega na hora
            </span>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[40%] bg-[radial-gradient(circle_at_30%_30%,rgba(15,118,110,.28),transparent_55%),radial-gradient(circle_at_80%_60%,rgba(234,88,12,.22),transparent_50%)] blur-2xl"
          />
          <div
            className="relative overflow-hidden rounded-[2rem] border border-white/30 p-6 text-white shadow-2xl md:p-8"
            style={{
              background: "linear-gradient(145deg,#0b1f3a 0%,#0f766e 55%,#ea580c 140%)",
            }}
          >
            <p className="text-sm uppercase tracking-[0.2em] text-white/70">Em 3 passos</p>
            <ol className="mt-5 space-y-4">
              {[
                "Preencha seus dados",
                "IA melhora o texto",
                "Pague R$4,90 e baixe o PDF",
              ].map((step, i) => (
                <li key={step} className="flex items-center gap-3 border-t border-white/15 pt-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-sm font-bold">
                    {i + 1}
                  </span>
                  <span className="font-medium">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="beneficios" className="border-t border-line bg-surface/50 py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">
            Por que usar o CurrículoJá?
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Feito para quem precisa de um currículo profissional rápido, bonito e pronto para vagas.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 rounded-3xl border border-line bg-surface px-5 py-4"
              >
                <CheckCircle2 className="mt-0.5 shrink-0 text-brand" size={20} />
                <span className="font-medium text-ink">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:items-center md:px-6">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold text-ink">
              Pronto para conquistar a vaga?
            </h2>
            <p className="mt-2 text-muted">Comece agora — menos de 2 minutos até o PDF.</p>
          </div>
          <Link to="/criar">
            <Button variant="cta" className="px-6 py-3 text-base">
              Criar meu currículo agora
            </Button>
          </Link>
        </div>
      </section>
    </Shell>
  );
}
