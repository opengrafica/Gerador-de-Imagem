"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { loadData, saveData, todayIso } from "./storage";
import {
  CLIENT_COLORS,
  type Client,
  type RotinaData,
  type Task,
  type TaskPriority,
  type TaskStatus,
} from "./types";

type RotinaContextValue = {
  ready: boolean;
  clients: Client[];
  tasks: Task[];
  addClient: (name: string, note?: string) => void;
  updateClient: (id: string, patch: Partial<Pick<Client, "name" | "note" | "color">>) => void;
  removeClient: (id: string) => void;
  addTask: (input: {
    title: string;
    clientId?: string | null;
    priority?: TaskPriority;
    dueDate?: string | null;
  }) => void;
  updateTask: (
    id: string,
    patch: Partial<Pick<Task, "title" | "clientId" | "status" | "priority" | "dueDate">>,
  ) => void;
  removeTask: (id: string) => void;
  resetDemo: () => void;
  todayTasks: Task[];
  overdueCount: number;
};

const RotinaContext = createContext<RotinaContextValue | null>(null);

const EMPTY: RotinaData = { clients: [], tasks: [] };
const listeners = new Set<() => void>();
let memory: RotinaData | null = null;

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): RotinaData {
  if (!memory) {
    memory = loadData();
  }
  return memory;
}

function getServerSnapshot(): RotinaData {
  return EMPTY;
}

function write(next: RotinaData) {
  memory = next;
  saveData(next);
  emit();
}

function newId() {
  return crypto.randomUUID();
}

export function RotinaProvider({ children }: { children: ReactNode }) {
  const data = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const ready = typeof window !== "undefined";

  const addClient = useCallback((name: string, note?: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const prev = getSnapshot();
    write({
      ...prev,
      clients: [
        {
          id: newId(),
          name: trimmed,
          note: note?.trim() || undefined,
          color: CLIENT_COLORS[prev.clients.length % CLIENT_COLORS.length],
          createdAt: new Date().toISOString(),
        },
        ...prev.clients,
      ],
    });
  }, []);

  const updateClient = useCallback(
    (id: string, patch: Partial<Pick<Client, "name" | "note" | "color">>) => {
      const prev = getSnapshot();
      write({
        ...prev,
        clients: prev.clients.map((c) => (c.id === id ? { ...c, ...patch } : c)),
      });
    },
    [],
  );

  const removeClient = useCallback((id: string) => {
    const prev = getSnapshot();
    write({
      clients: prev.clients.filter((c) => c.id !== id),
      tasks: prev.tasks.map((t) =>
        t.clientId === id ? { ...t, clientId: null, updatedAt: new Date().toISOString() } : t,
      ),
    });
  }, []);

  const addTask = useCallback(
    (input: {
      title: string;
      clientId?: string | null;
      priority?: TaskPriority;
      dueDate?: string | null;
    }) => {
      const title = input.title.trim();
      if (!title) return;
      const now = new Date().toISOString();
      const prev = getSnapshot();
      write({
        ...prev,
        tasks: [
          {
            id: newId(),
            title,
            clientId: input.clientId ?? null,
            status: "todo" as TaskStatus,
            priority: input.priority ?? "medium",
            dueDate: input.dueDate ?? todayIso(),
            createdAt: now,
            updatedAt: now,
          },
          ...prev.tasks,
        ],
      });
    },
    [],
  );

  const updateTask = useCallback(
    (
      id: string,
      patch: Partial<Pick<Task, "title" | "clientId" | "status" | "priority" | "dueDate">>,
    ) => {
      const prev = getSnapshot();
      write({
        ...prev,
        tasks: prev.tasks.map((t) =>
          t.id === id ? { ...t, ...patch, updatedAt: new Date().toISOString() } : t,
        ),
      });
    },
    [],
  );

  const removeTask = useCallback((id: string) => {
    const prev = getSnapshot();
    write({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== id),
    });
  }, []);

  const resetDemo = useCallback(() => {
    localStorage.removeItem("rotina.v1");
    memory = null;
    write(loadData());
  }, []);

  const today = todayIso();
  const todayTasks = useMemo(
    () =>
      data.tasks
        .filter(
          (t) =>
            t.status !== "done" &&
            (t.dueDate === today || (t.dueDate !== null && t.dueDate < today)),
        )
        .sort((a, b) => {
          const priorityRank = { high: 0, medium: 1, low: 2 };
          if (priorityRank[a.priority] !== priorityRank[b.priority]) {
            return priorityRank[a.priority] - priorityRank[b.priority];
          }
          return (a.dueDate || "").localeCompare(b.dueDate || "");
        }),
    [data.tasks, today],
  );

  const overdueCount = useMemo(
    () => data.tasks.filter((t) => t.status !== "done" && t.dueDate && t.dueDate < today).length,
    [data.tasks, today],
  );

  const value: RotinaContextValue = {
    ready,
    clients: data.clients,
    tasks: data.tasks,
    addClient,
    updateClient,
    removeClient,
    addTask,
    updateTask,
    removeTask,
    resetDemo,
    todayTasks,
    overdueCount,
  };

  return <RotinaContext.Provider value={value}>{children}</RotinaContext.Provider>;
}

export function useRotina() {
  const ctx = useContext(RotinaContext);
  if (!ctx) throw new Error("useRotina deve ser usado dentro de RotinaProvider");
  return ctx;
}
