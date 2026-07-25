import { TEMPLATES } from "@/data/constants";
import type { ResumeFormData, TemplateId } from "@/types";
import { cn } from "@/components/ui";

export function ResumePreview({
  data,
  templateId,
  className,
}: {
  data: ResumeFormData;
  templateId: TemplateId;
  className?: string;
}) {
  const template = TEMPLATES.find((t) => t.id === templateId) ?? TEMPLATES[0];
  const accent = template.accent;

  const isMinimal = templateId === "minimalista" || templateId === "classico";
  const isDark = templateId === "preto" || templateId === "executivo";
  const isCreative = templateId === "criativo" || templateId === "jovem-aprendiz";

  return (
    <div
      id="resume-preview"
      className={cn(
        "mx-auto w-full max-w-[720px] overflow-hidden rounded-2xl border border-line bg-white text-slate-900 shadow-sm",
        className,
      )}
      style={{ fontFamily: isMinimal ? "Georgia, serif" : "Manrope, sans-serif" }}
    >
      <div
        className={cn("px-8 py-7", isDark && "text-white")}
        style={{
          background: isDark
            ? accent
            : isCreative
              ? `linear-gradient(135deg, ${accent}22, #fff 55%)`
              : "#fff",
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{data.fullName || "Seu Nome"}</h1>
            <p className={cn("mt-2 text-sm", isDark ? "text-white/80" : "text-slate-600")}>
              {[data.city, data.phone, data.email].filter(Boolean).join(" · ")}
            </p>
          </div>
          {!isMinimal && (
            <div
              className="rounded-full px-3 py-1 text-xs font-semibold text-white"
              style={{ background: accent }}
            >
              {template.name}
            </div>
          )}
        </div>

        {(data.summary || data.objective) && (
          <section className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: isDark ? "#fff" : accent }}>
              Resumo profissional
            </h2>
            <p className={cn("mt-2 text-sm leading-relaxed", isDark ? "text-white/90" : "text-slate-700")}>
              {data.summary || data.objective}
            </p>
          </section>
        )}

        <section className="mt-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: isDark ? "#fff" : accent }}>
            Objetivo
          </h2>
          <p className={cn("mt-2 text-sm leading-relaxed", isDark ? "text-white/90" : "text-slate-700")}>
            {data.objective || "—"}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: isDark ? "#fff" : accent }}>
            Experiências
          </h2>
          <div className="mt-2 space-y-3">
            {data.experiences.map((exp, i) => (
              <div key={i}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold">
                    {exp.role || "Cargo"} — {exp.company || "Empresa"}
                  </p>
                  <p className={cn("text-xs", isDark ? "text-white/70" : "text-slate-500")}>{exp.period}</p>
                </div>
                <p className={cn("mt-1 text-sm", isDark ? "text-white/85" : "text-slate-700")}>
                  {exp.description || "Descrição das atividades."}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: isDark ? "#fff" : accent }}>
              Escolaridade
            </h2>
            <div className="mt-2 space-y-2">
              {data.education.map((ed, i) => (
                <div key={i} className="text-sm">
                  <p className="font-semibold">{ed.course || "Curso"}</p>
                  <p className={isDark ? "text-white/75" : "text-slate-600"}>
                    {ed.institution} {ed.period ? `· ${ed.period}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: isDark ? "#fff" : accent }}>
              Competências
            </h2>
            <p className={cn("mt-2 text-sm", isDark ? "text-white/85" : "text-slate-700")}>
              {data.skills || "—"}
            </p>
            <h2
              className="mt-4 text-xs font-bold uppercase tracking-[0.16em]"
              style={{ color: isDark ? "#fff" : accent }}
            >
              Cursos
            </h2>
            <p className={cn("mt-2 text-sm", isDark ? "text-white/85" : "text-slate-700")}>
              {data.courses || "—"}
            </p>
            <h2
              className="mt-4 text-xs font-bold uppercase tracking-[0.16em]"
              style={{ color: isDark ? "#fff" : accent }}
            >
              Idiomas
            </h2>
            <p className={cn("mt-2 text-sm", isDark ? "text-white/85" : "text-slate-700")}>
              {data.languages || "—"}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
