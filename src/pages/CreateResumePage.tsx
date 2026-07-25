import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DEMO_RESUME, EMPTY_RESUME, TEMPLATES } from "@/data/constants";
import { Shell } from "@/components/layout/Shell";
import { Button, Card, Input, Label, SectionTitle, Textarea } from "@/components/ui";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { improveResumeWithAI } from "@/lib/openrouter";
import { createResume, saveDraft } from "@/lib/store";
import type { ResumeFormData, TemplateId } from "@/types";

export function CreateResumePage() {
  const navigate = useNavigate();
  const [data, setData] = useState<ResumeFormData>(EMPTY_RESUME);
  const [templateId, setTemplateId] = useState<TemplateId>("moderno");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [loadingAI, setLoadingAI] = useState(false);
  const [step, setStep] = useState(1);

  const canContinue = useMemo(
    () => data.fullName && data.email && data.phone && data.objective,
    [data],
  );

  function update<K extends keyof ResumeFormData>(key: K, value: ResumeFormData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  async function onImprove() {
    setLoadingAI(true);
    try {
      const result = await improveResumeWithAI(data);
      setData(result.data);
      setKeywords(result.keywords);
      saveDraft(result.data);
    } finally {
      setLoadingAI(false);
    }
  }

  function onSubmit() {
    const resume = createResume(data, templateId);
    navigate(`/pagamento/${resume.id}`);
  }

  return (
    <Shell>
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
        <SectionTitle
          title="Cadastro do currículo"
          subtitle="Preencha seus dados. A IA melhora o texto antes do pagamento."
        />

        <div className="mb-6 flex flex-wrap gap-2">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setStep(n)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                step === n ? "bg-brand text-white" : "border border-line bg-surface text-muted"
              }`}
            >
              Passo {n}
            </button>
          ))}
          <Button variant="secondary" onClick={() => setData(DEMO_RESUME)}>
            Preencher demo
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
          <Card>
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <Label>Nome completo</Label>
                  <Input value={data.fullName} onChange={(e) => update("fullName", e.target.value)} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label>Data de nascimento</Label>
                    <Input
                      type="date"
                      value={data.birthDate}
                      onChange={(e) => update("birthDate", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Telefone</Label>
                    <Input value={data.phone} onChange={(e) => update("phone", e.target.value)} />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label>E-mail</Label>
                    <Input
                      type="email"
                      value={data.email}
                      onChange={(e) => update("email", e.target.value)}
                    />
                  </div>
                  <div>
                    <Label>Cidade</Label>
                    <Input value={data.city} onChange={(e) => update("city", e.target.value)} />
                  </div>
                </div>
                <div>
                  <Label>Objetivo profissional</Label>
                  <Textarea
                    rows={3}
                    value={data.objective}
                    onChange={(e) => update("objective", e.target.value)}
                  />
                </div>
                <Button disabled={!canContinue} onClick={() => setStep(2)}>
                  Continuar
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <Label>Experiências profissionais</Label>
                  {data.experiences.map((exp, i) => (
                    <div key={i} className="mt-2 space-y-2 rounded-2xl border border-line p-3">
                      <Input
                        placeholder="Empresa"
                        value={exp.company}
                        onChange={(e) => {
                          const next = [...data.experiences];
                          next[i] = { ...exp, company: e.target.value };
                          update("experiences", next);
                        }}
                      />
                      <Input
                        placeholder="Cargo"
                        value={exp.role}
                        onChange={(e) => {
                          const next = [...data.experiences];
                          next[i] = { ...exp, role: e.target.value };
                          update("experiences", next);
                        }}
                      />
                      <Input
                        placeholder="Período"
                        value={exp.period}
                        onChange={(e) => {
                          const next = [...data.experiences];
                          next[i] = { ...exp, period: e.target.value };
                          update("experiences", next);
                        }}
                      />
                      <Textarea
                        placeholder="Descrição"
                        rows={2}
                        value={exp.description}
                        onChange={(e) => {
                          const next = [...data.experiences];
                          next[i] = { ...exp, description: e.target.value };
                          update("experiences", next);
                        }}
                      />
                    </div>
                  ))}
                  <Button
                    variant="secondary"
                    className="mt-2"
                    onClick={() =>
                      update("experiences", [
                        ...data.experiences,
                        { company: "", role: "", period: "", description: "" },
                      ])
                    }
                  >
                    + Experiência
                  </Button>
                </div>

                <div>
                  <Label>Escolaridade</Label>
                  {data.education.map((ed, i) => (
                    <div key={i} className="mt-2 grid gap-2 sm:grid-cols-3">
                      <Input
                        placeholder="Instituição"
                        value={ed.institution}
                        onChange={(e) => {
                          const next = [...data.education];
                          next[i] = { ...ed, institution: e.target.value };
                          update("education", next);
                        }}
                      />
                      <Input
                        placeholder="Curso"
                        value={ed.course}
                        onChange={(e) => {
                          const next = [...data.education];
                          next[i] = { ...ed, course: e.target.value };
                          update("education", next);
                        }}
                      />
                      <Input
                        placeholder="Período"
                        value={ed.period}
                        onChange={(e) => {
                          const next = [...data.education];
                          next[i] = { ...ed, period: e.target.value };
                          update("education", next);
                        }}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <Label>Cursos</Label>
                  <Textarea rows={2} value={data.courses} onChange={(e) => update("courses", e.target.value)} />
                </div>
                <div>
                  <Label>Habilidades</Label>
                  <Textarea rows={2} value={data.skills} onChange={(e) => update("skills", e.target.value)} />
                </div>
                <div>
                  <Label>Idiomas</Label>
                  <Input value={data.languages} onChange={(e) => update("languages", e.target.value)} />
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" onClick={() => setStep(1)}>
                    Voltar
                  </Button>
                  <Button variant="primary" disabled={loadingAI} onClick={onImprove}>
                    {loadingAI ? "Melhorando com IA..." : "Melhorar com IA"}
                  </Button>
                  <Button onClick={() => setStep(3)}>Escolher modelo</Button>
                </div>
                {keywords.length > 0 && (
                  <p className="text-sm text-muted">
                    Palavras-chave: <strong className="text-ink">{keywords.join(", ")}</strong>
                  </p>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <Label>Escolha um modelo</Label>
                <div className="grid gap-3 sm:grid-cols-2">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTemplateId(t.id)}
                      className={`rounded-2xl border px-4 py-3 text-left transition ${
                        templateId === t.id
                          ? "border-brand bg-brand/10"
                          : "border-line bg-paper hover:border-brand/40"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full" style={{ background: t.accent }} />
                        <span className="font-semibold text-ink">{t.name}</span>
                      </div>
                      <p className="mt-1 text-xs text-muted">{t.description}</p>
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" onClick={() => setStep(2)}>
                    Voltar
                  </Button>
                  <Button variant="cta" onClick={onSubmit}>
                    Ir para pagamento — R$4,90
                  </Button>
                </div>
              </div>
            )}
          </Card>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-3 text-sm font-medium text-muted">Prévia ao vivo</p>
            <ResumePreview data={data} templateId={templateId} />
          </div>
        </div>
      </div>
    </Shell>
  );
}
