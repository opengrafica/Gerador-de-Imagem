import Link from "next/link";

const pains = [
  {
    title: "O que fazer hoje?",
    text: "Uma vista só com o que vence hoje e o que já atrasou — por cliente.",
  },
  {
    title: "Nada cai no esquecimento",
    text: "Follow-ups, propostas e entregas ficam amarrados a cada cliente.",
  },
  {
    title: "Pronto para escalar",
    text: "Começa simples. Depois: login, time, lembretes e portal do cliente.",
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(20,32,28,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(20,32,28,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at 50% 20%, black 20%, transparent 75%)",
        }}
      />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold tracking-tight text-brand-deep">
          Rotina
        </div>
        <nav className="flex items-center gap-3 text-sm">
          <a href="#dor" className="hidden text-muted transition hover:text-ink sm:inline">
            A dor
          </a>
          <Link
            href="/app"
            className="rounded-full bg-brand px-4 py-2 font-medium text-white transition hover:bg-brand-deep"
          >
            Abrir app
          </Link>
        </nav>
      </header>

      <main>
        <section className="relative mx-auto grid min-h-[calc(100vh-5.5rem)] w-full max-w-6xl items-end gap-10 px-6 pb-16 pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24">
          <div className="relative z-10 max-w-xl">
            <p className="animate-rise font-[family-name:var(--font-fraunces)] text-5xl font-semibold leading-[0.95] tracking-tight text-brand-deep sm:text-6xl md:text-7xl">
              <span className="brand-shimmer">Rotina</span>
            </p>
            <h1 className="animate-rise-delay mt-5 max-w-lg font-[family-name:var(--font-fraunces)] text-3xl font-medium leading-tight text-ink sm:text-4xl">
              Tarefas do dia, organizadas por cliente.
            </h1>
            <p className="animate-rise-delay-2 mt-4 max-w-md text-lg leading-relaxed text-muted">
              Para quem atende gente todo dia e não pode esquecer follow-up, entrega ou proposta.
            </p>
            <div className="animate-rise-delay-2 mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/app"
                className="rounded-full bg-ink px-6 py-3 text-base font-medium text-paper transition hover:bg-brand-deep"
              >
                Começar grátis
              </Link>
              <a
                href="#dor"
                className="rounded-full border border-line bg-white/50 px-6 py-3 text-base font-medium text-ink backdrop-blur transition hover:bg-white/80"
              >
                Ver a dor
              </a>
            </div>
          </div>

          <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[520px]">
            <div
              aria-hidden
              className="animate-drift absolute -inset-8 rounded-[40%] bg-[radial-gradient(circle_at_30%_30%,rgba(15,92,76,0.35),transparent_55%),radial-gradient(circle_at_70%_60%,rgba(217,119,6,0.28),transparent_50%)] blur-2xl"
            />
            <div
              className="absolute inset-0 overflow-hidden rounded-[2rem] border border-white/40 shadow-[var(--shadow)]"
              style={{
                background:
                  "linear-gradient(145deg, #0a3d34 0%, #0f5c4c 45%, #1a6b55 70%, #b45309 140%)",
              }}
            >
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22 viewBox=%220 0 160 160%22><circle cx=%2220%22 cy=%2220%22 r=%221.5%22 fill=%22rgba(255,255,255,0.12)%22/></svg>')] opacity-70" />
              <div className="relative flex h-full flex-col justify-between p-6 text-white sm:p-8">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-white/70">Hoje</p>
                  <p className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl">
                    4 prioridades
                  </p>
                  <p className="mt-1 text-white/75">2 atrasadas · 3 clientes ativos</p>
                </div>
                <ul className="space-y-3">
                  {[
                    ["Clínica Horizonte", "Enviar proposta"],
                    ["Studio Alma", "Confirmar reunião"],
                    ["Mercado Livre do Bairro", "Atualizar catálogo"],
                  ].map(([client, task]) => (
                    <li
                      key={task}
                      className="flex items-center justify-between gap-3 border-t border-white/15 pt-3 text-sm sm:text-base"
                    >
                      <span className="text-white/70">{client}</span>
                      <span className="font-medium">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="dor" className="border-t border-line bg-white/40 py-20 backdrop-blur-sm">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-[family-name:var(--font-fraunces)] text-3xl text-brand-deep sm:text-4xl">
              A dor do dia a dia
            </p>
            <p className="mt-3 max-w-2xl text-lg text-muted">
              Você não precisa de mais um to-do genérico. Precisa saber, em 10 segundos, o que cada
              cliente espera de você hoje.
            </p>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {pains.map((item) => (
                <article key={item.title}>
                  <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-end">
            <div>
              <p className="font-[family-name:var(--font-fraunces)] text-3xl text-brand-deep sm:text-4xl">
                Venda agora. Escala depois.
              </p>
              <p className="mt-3 max-w-xl text-lg text-muted">
                Use o app hoje. Ofereça para freelancers, clínicas e agências. Depois adicione login,
                times e cobrança.
              </p>
            </div>
            <Link
              href="/app"
              className="rounded-full bg-accent px-6 py-3 font-medium text-white transition hover:brightness-95"
            >
              Entrar no app
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        Rotina — tarefas do dia por cliente
      </footer>
    </div>
  );
}
