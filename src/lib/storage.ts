import type { Client, RotinaData, Task } from "./types";
import { CLIENT_COLORS } from "./types";

export const STORAGE_KEY = "rotina.v1";

function id() {
  return crypto.randomUUID();
}

export function createSeedData(): RotinaData {
  const now = new Date();
  const today = toDateInput(now);
  const tomorrow = toDateInput(new Date(now.getTime() + 86400000));
  const yesterday = toDateInput(new Date(now.getTime() - 86400000));

  const clients: Client[] = [
    {
      id: id(),
      name: "Clínica Horizonte",
      note: "Retornos e propostas",
      color: CLIENT_COLORS[0],
      createdAt: now.toISOString(),
    },
    {
      id: id(),
      name: "Studio Alma",
      note: "Campanha de lançamento",
      color: CLIENT_COLORS[1],
      createdAt: now.toISOString(),
    },
    {
      id: id(),
      name: "Mercado Livre do Bairro",
      note: "Operação diária",
      color: CLIENT_COLORS[2],
      createdAt: now.toISOString(),
    },
  ];

  const tasks: Task[] = [
    {
      id: id(),
      title: "Enviar proposta de redes sociais",
      clientId: clients[0].id,
      status: "todo",
      priority: "high",
      dueDate: today,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      id: id(),
      title: "Confirmar horário da reunião",
      clientId: clients[1].id,
      status: "doing",
      priority: "medium",
      dueDate: today,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      id: id(),
      title: "Atualizar cards do catálogo",
      clientId: clients[2].id,
      status: "todo",
      priority: "medium",
      dueDate: tomorrow,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      id: id(),
      title: "Cobrar feedback do briefing",
      clientId: clients[0].id,
      status: "todo",
      priority: "high",
      dueDate: yesterday,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
    {
      id: id(),
      title: "Organizar arquivos da semana",
      clientId: null,
      status: "todo",
      priority: "low",
      dueDate: today,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    },
  ];

  return { clients, tasks };
}

export function loadData(): RotinaData {
  if (typeof window === "undefined") {
    return { clients: [], tasks: [] };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createSeedData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as RotinaData;
  } catch {
    const seed = createSeedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }
}

export function saveData(data: RotinaData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function toDateInput(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayIso() {
  return toDateInput(new Date());
}

export function formatDateLabel(iso: string | null) {
  if (!iso) return "Sem prazo";
  const today = todayIso();
  if (iso === today) return "Hoje";
  const tomorrow = toDateInput(new Date(Date.now() + 86400000));
  if (iso === tomorrow) return "Amanhã";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

export function isOverdue(iso: string | null, status: string) {
  if (!iso || status === "done") return false;
  return iso < todayIso();
}
