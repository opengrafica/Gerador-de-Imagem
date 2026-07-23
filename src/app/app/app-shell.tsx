"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { formatDateLabel, isOverdue, todayIso } from "@/lib/storage";
import { useRotina } from "@/lib/rotina-context";
import type { Task, TaskPriority, TaskStatus } from "@/lib/types";

type Tab = "hoje" | "tarefas" | "clientes";

const priorityLabel: Record<TaskPriority, string> = {
  high: "Alta",
  medium: "Média",
  low: "Baixa",
};

const statusLabel: Record<TaskStatus, string> = {
  todo: "A fazer",
  doing: "Em andamento",
  done: "Feita",
};

export default function AppShell() {
  const {
    ready,
    clients,
    tasks,
    todayTasks,
    overdueCount,
    addTask,
    updateTask,
    removeTask,
    addClient,
    removeClient,
    resetDemo,
  } = useRotina();

  const [tab, setTab] = useState<Tab>("hoje");
  const [title, setTitle] = useState("");
  const [clientId, setClientId] = useState<string>("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [dueDate, setDueDate] = useState(todayIso());
  const [clientName, setClientName] = useState("");
  const [clientNote, setClientNote] = useState("");
  const [filterClient, setFilterClient] = useState<string>("all");

  const clientMap = useMemo(() => {
    const map = new Map(clients.map((c) => [c.id, c]));
    return map;
  }, [clients]);

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((t) => (filterClient === "all" ? true : t.clientId === filterClient))
      .sort((a, b) => {
        if (a.status === "done" && b.status !== "done") return 1;
        if (b.status === "done" && a.status !== "done") return -1;
        return (a.dueDate || "9999").localeCompare(b.dueDate || "9999");
      });
  }, [tasks, filterClient]);

  function onAddTask(e: FormEvent) {
    e.preventDefault();
    addTask({
      title,
      clientId: clientId || null,
      priority,
      dueDate: dueDate || null,
    });
    setTitle("");
    setPriority("medium");
    setDueDate(todayIso());
  }

  function onAddClient(e: FormEvent) {
    e.preventDefault();
    addClient(clientName, clientNote);
    setClientName("");
    setClientNote("");
  }

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted">
        Carregando Rotina…
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-5 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <Link
            href="/"
            className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-brand-deep"
          >
            Rotina
          </Link>
          <p className="mt-1 text-sm text-muted">
            {todayTasks.length} para hoje
            {overdueCount > 0 ? ` · ${overdueCount} atrasada${overdueCount > 1 ? "s" : ""}` : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetDemo}
            className="rounded-full border border-line bg-white/60 px-3 py-1.5 text-sm text-muted transition hover:text-ink"
          >
            Reset demo
          </button>
          <Link
            href="/"
            className="rounded-full border border-line bg-white/60 px-3 py-1.5 text-sm text-muted transition hover:text-ink"
          >
            Site
          </Link>
        </div>
      </header>

      <nav className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {(
          [
            ["hoje", "Hoje"],
            ["tarefas", "Todas"],
            ["clientes", "Clientes"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              tab === id
                ? "bg-brand text-white"
                : "border border-line bg-white/50 text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="mt-6 grid flex-1 gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="h-fit rounded-3xl border border-line bg-white/70 p-5 shadow-[var(--shadow)] backdrop-blur">
          {tab === "clientes" ? (
            <form onSubmit={onAddClient} className="space-y-3">
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl text-ink">
                Novo cliente
              </h2>
              <input
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Nome do cliente"
                className="w-full rounded-2xl border border-line bg-paper px-3 py-2.5 outline-none ring-brand focus:ring-2"
                required
              />
              <input
                value={clientNote}
                onChange={(e) => setClientNote(e.target.value)}
                placeholder="Nota (opcional)"
                className="w-full rounded-2xl border border-line bg-paper px-3 py-2.5 outline-none ring-brand focus:ring-2"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-ink px-4 py-2.5 font-medium text-paper transition hover:bg-brand-deep"
              >
                Adicionar cliente
              </button>
            </form>
          ) : (
            <form onSubmit={onAddTask} className="space-y-3">
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl text-ink">
                Nova tarefa
              </h2>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="O que precisa ser feito?"
                className="w-full rounded-2xl border border-line bg-paper px-3 py-2.5 outline-none ring-brand focus:ring-2"
                required
              />
              <select
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                className="w-full rounded-2xl border border-line bg-paper px-3 py-2.5 outline-none ring-brand focus:ring-2"
              >
                <option value="">Sem cliente</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TaskPriority)}
                  className="w-full rounded-2xl border border-line bg-paper px-3 py-2.5 outline-none ring-brand focus:ring-2"
                >
                  <option value="high">Alta</option>
                  <option value="medium">Média</option>
                  <option value="low">Baixa</option>
                </select>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full rounded-2xl border border-line bg-paper px-3 py-2.5 outline-none ring-brand focus:ring-2"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-ink px-4 py-2.5 font-medium text-paper transition hover:bg-brand-deep"
              >
                Adicionar tarefa
              </button>
            </form>
          )}
        </aside>

        <section className="min-w-0">
          {tab === "hoje" && (
            <TaskList
              title="Foco de hoje"
              empty="Nada para hoje. Adicione uma tarefa com prazo de hoje."
              tasks={todayTasks}
              clientMap={clientMap}
              onStatus={(id, status) => updateTask(id, { status })}
              onRemove={removeTask}
            />
          )}

          {tab === "tarefas" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">
                  Todas as tarefas
                </h2>
                <select
                  value={filterClient}
                  onChange={(e) => setFilterClient(e.target.value)}
                  className="rounded-full border border-line bg-white/70 px-3 py-2 text-sm outline-none ring-brand focus:ring-2"
                >
                  <option value="all">Todos os clientes</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <TaskList
                title=""
                empty="Nenhuma tarefa ainda."
                tasks={filteredTasks}
                clientMap={clientMap}
                onStatus={(id, status) => updateTask(id, { status })}
                onRemove={removeTask}
                showDone
              />
            </div>
          )}

          {tab === "clientes" && (
            <div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">
                Clientes
              </h2>
              <ul className="mt-4 space-y-3">
                {clients.length === 0 && (
                  <li className="rounded-3xl border border-dashed border-line bg-white/50 px-5 py-8 text-muted">
                    Cadastre seu primeiro cliente ao lado.
                  </li>
                )}
                {clients.map((client) => {
                  const open = tasks.filter(
                    (t) => t.clientId === client.id && t.status !== "done",
                  ).length;
                  return (
                    <li
                      key={client.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-white/70 px-5 py-4"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className="mt-1 inline-block h-3 w-3 rounded-full"
                          style={{ background: client.color }}
                        />
                        <div>
                          <p className="font-medium text-ink">{client.name}</p>
                          <p className="text-sm text-muted">
                            {client.note || "Sem nota"} · {open} aberta{open === 1 ? "" : "s"}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeClient(client.id)}
                        className="text-sm text-danger/80 transition hover:text-danger"
                      >
                        Remover
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function TaskList({
  title,
  empty,
  tasks,
  clientMap,
  onStatus,
  onRemove,
  showDone = false,
}: {
  title: string;
  empty: string;
  tasks: Task[];
  clientMap: Map<string, { name: string; color: string }>;
  onStatus: (id: string, status: TaskStatus) => void;
  onRemove: (id: string) => void;
  showDone?: boolean;
}) {
  const visible = showDone ? tasks : tasks.filter((t) => t.status !== "done");

  return (
    <div>
      {title ? (
        <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">{title}</h2>
      ) : null}
      <ul className={`space-y-3 ${title ? "mt-4" : ""}`}>
        {visible.length === 0 && (
          <li className="rounded-3xl border border-dashed border-line bg-white/50 px-5 py-8 text-muted">
            {empty}
          </li>
        )}
        {visible.map((task) => {
          const client = task.clientId ? clientMap.get(task.clientId) : null;
          const overdue = isOverdue(task.dueDate, task.status);
          return (
            <li
              key={task.id}
              className="rounded-3xl border border-line bg-white/75 px-4 py-4 transition hover:bg-white sm:px-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {client && (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium text-white"
                        style={{ background: client.color }}
                      >
                        {client.name}
                      </span>
                    )}
                    <span
                      className={`text-xs font-medium ${
                        overdue ? "text-danger" : "text-muted"
                      }`}
                    >
                      {overdue ? "Atrasada · " : ""}
                      {formatDateLabel(task.dueDate)}
                    </span>
                    <span className="text-xs text-muted">{priorityLabel[task.priority]}</span>
                  </div>
                  <p
                    className={`mt-2 text-base font-medium ${
                      task.status === "done" ? "text-muted line-through" : "text-ink"
                    }`}
                  >
                    {task.title}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={task.status}
                    onChange={(e) => onStatus(task.id, e.target.value as TaskStatus)}
                    className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm outline-none"
                    aria-label="Status da tarefa"
                  >
                    <option value="todo">{statusLabel.todo}</option>
                    <option value="doing">{statusLabel.doing}</option>
                    <option value="done">{statusLabel.done}</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => onRemove(task.id)}
                    className="rounded-full px-2 py-1.5 text-sm text-muted transition hover:text-danger"
                    aria-label="Remover tarefa"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
