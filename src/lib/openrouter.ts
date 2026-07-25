import type { ResumeFormData } from "@/types";

const OPENROUTER_KEY = import.meta.env.VITE_OPENROUTER_API_KEY as string | undefined;

function polishLocal(text: string) {
  return text
    .replace(/\s+/g, " ")
    .replace(/\bi\b/gi, "e")
    .trim()
    .replace(/^./, (c) => c.toUpperCase());
}

function localImprove(data: ResumeFormData): ResumeFormData {
  const summary =
    data.summary?.trim() ||
    `${data.fullName.split(" ")[0]} é profissional de ${data.city || "sua cidade"}, com foco em ${
      data.objective.split(" ").slice(0, 8).join(" ") || "resultados"
    }. Destaca-se por ${data.skills.split(",")[0]?.trim() || "organização"} e comunicação.`;

  return {
    ...data,
    objective: polishLocal(
      data.objective ||
        "Busco oportunidade para aplicar minhas competências e contribuir com resultados.",
    ),
    summary: polishLocal(summary),
    skills: data.skills
      .split(",")
      .map((s) => polishLocal(s))
      .filter(Boolean)
      .join(", "),
    experiences: data.experiences.map((exp) => ({
      ...exp,
      description: polishLocal(
        exp.description ||
          `Responsável por atividades de ${exp.role || "apoio"}, com foco em qualidade e atendimento.`,
      ),
    })),
  };
}

export async function improveResumeWithAI(data: ResumeFormData): Promise<{
  data: ResumeFormData;
  keywords: string[];
  source: "openrouter" | "demo";
}> {
  if (!OPENROUTER_KEY || OPENROUTER_KEY.includes("your-")) {
    const improved = localImprove(data);
    return {
      data: improved,
      keywords: [
        "organização",
        "atendimento ao cliente",
        "comunicação",
        "trabalho em equipe",
        "pacote office",
        "proatividade",
      ],
      source: "demo",
    };
  }

  const prompt = `Você é um especialista em RH no Brasil. Melhore este currículo em JSON:
1) Corrija português
2) Melhore textos
3) Gere summary profissional
4) Sugira keywords
Retorne APENAS JSON: {"data": {...mesmo formato...}, "keywords": string[]}

Dados:
${JSON.stringify(data)}`;

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENROUTER_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": window.location.origin,
      "X-Title": "CurriculoJa",
    },
    body: JSON.stringify({
      model: "google/gemini-2.0-flash-001",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    }),
  });

  if (!res.ok) {
    const improved = localImprove(data);
    return { data: improved, keywords: ["comunicação", "organização"], source: "demo" };
  }

  const json = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = json.choices?.[0]?.message?.content ?? "{}";
  try {
    const parsed = JSON.parse(content) as { data: ResumeFormData; keywords: string[] };
    return { data: parsed.data, keywords: parsed.keywords ?? [], source: "openrouter" };
  } catch {
    return { data: localImprove(data), keywords: ["proatividade"], source: "demo" };
  }
}

export async function generateCoverLetter(data: ResumeFormData) {
  return `Prezado(a) recrutador(a),

Meu nome é ${data.fullName} e tenho grande interesse em contribuir com a sua empresa. ${
    data.summary || data.objective
  }

Minhas principais competências incluem ${data.skills}. Estou à disposição para uma conversa.

Atenciosamente,
${data.fullName}
${data.phone} | ${data.email}`;
}

export async function generateLinkedInProfile(data: ResumeFormData) {
  return {
    headline: `${data.experiences[0]?.role || "Profissional"} | ${data.city || "Brasil"} | Aberto(a) a oportunidades`,
    about: data.summary || data.objective,
    experienceTips: data.experiences.map(
      (e) => `${e.role} na ${e.company}: destaque resultados e palavras-chave de vagas.`,
    ),
  };
}
