import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Shell } from "@/components/layout/Shell";
import { Button, Card, SectionTitle } from "@/components/ui";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { TEMPLATES, UPSELLS } from "@/data/constants";
import { checkoutUpsell, formatBRL } from "@/lib/mercadopago";
import {
  generateCoverLetter,
  generateLinkedInProfile,
} from "@/lib/openrouter";
import { downloadElementAsPdf, whatsappShareUrl } from "@/lib/pdf";
import { getResume, updateResumeTemplate } from "@/lib/store";
import type { TemplateId } from "@/types";

export function SuccessPage() {
  const { resumeId = "" } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(() => getResume(resumeId));
  const [busy, setBusy] = useState(false);
  const [upsellMsg, setUpsellMsg] = useState("");

  useEffect(() => {
    setResume(getResume(resumeId));
  }, [resumeId]);

  if (!resume || !resume.paid) {
    return (
      <Shell>
        <div className="mx-auto max-w-lg px-4 py-16 text-center">
          <h1 className="text-2xl font-semibold">Pagamento ainda não liberado</h1>
          <Link to={resume ? `/pagamento/${resume.id}` : "/criar"} className="mt-4 inline-block text-brand">
            Ir ao pagamento
          </Link>
        </div>
      </Shell>
    );
  }

  const paidResume = resume;

  async function download() {
    const el = document.getElementById("resume-preview");
    if (!el) return;
    setBusy(true);
    try {
      await downloadElementAsPdf(
        el,
        `curriculo-${paidResume.data.fullName.replace(/\s+/g, "-").toLowerCase()}.pdf`,
      );
    } finally {
      setBusy(false);
    }
  }

  function share() {
    const url = whatsappShareUrl(
      `Acabei de criar meu currículo profissional no CurrículoJá! ${window.location.origin}`,
    );
    window.open(url, "_blank");
  }

  async function buyUpsell(id: (typeof UPSELLS)[number]["id"], price: number) {
    setBusy(true);
    try {
      await checkoutUpsell({ resumeId, product: id, amount: price });
      if (id === "cover_letter" || id === "complete_pack") {
        const letter = await generateCoverLetter(paidResume.data);
        localStorage.setItem(`curriculoja.cover.${resumeId}`, letter);
      }
      if (id === "linkedin" || id === "complete_pack") {
        const linkedin = await generateLinkedInProfile(paidResume.data);
        localStorage.setItem(`curriculoja.linkedin.${resumeId}`, JSON.stringify(linkedin));
      }
      setUpsellMsg("Upsell liberado! Conteúdo salvo neste dispositivo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <SectionTitle
          title="Parabéns! Seu currículo foi criado com sucesso."
          subtitle="Visualize o modelo, baixe o PDF e compartilhe."
        />

        <div className="mb-6 flex flex-wrap gap-2">
          <Button variant="cta" disabled={busy} onClick={download}>
            Baixar PDF
          </Button>
          <Button variant="secondary" onClick={share}>
            Compartilhar
          </Button>
          <Button variant="secondary" onClick={() => navigate("/criar")}>
            Criar outro currículo
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <Card>
            <p className="mb-3 text-sm font-semibold text-ink">Modelos</p>
            <div className="space-y-2">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    updateResumeTemplate(resumeId, t.id);
                    setResume(getResume(resumeId));
                  }}
                  className={`flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm ${
                    resume.templateId === t.id
                      ? "border-brand bg-brand/10"
                      : "border-line hover:border-brand/40"
                  }`}
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: t.accent }} />
                  {t.name}
                </button>
              ))}
            </div>
          </Card>

          <ResumePreview data={resume.data} templateId={resume.templateId as TemplateId} />
        </div>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-ink">
            Quer potencializar seu resultado?
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {UPSELLS.map((u) => (
              <Card key={u.id}>
                <h3 className="font-semibold text-ink">{u.title}</h3>
                <p className="mt-2 text-sm text-muted">{u.description}</p>
                <p className="mt-3 text-lg font-bold text-brand">+{formatBRL(u.price)}</p>
                <Button
                  className="mt-3 w-full"
                  variant="secondary"
                  disabled={busy}
                  onClick={() => buyUpsell(u.id, u.price)}
                >
                  Adicionar
                </Button>
              </Card>
            ))}
          </div>
          {upsellMsg ? <p className="mt-3 text-sm text-success">{upsellMsg}</p> : null}
        </section>
      </div>
    </Shell>
  );
}
