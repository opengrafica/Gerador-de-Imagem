export type TaskStatus = "todo" | "doing" | "done";
export type TaskPriority = "low" | "medium" | "high";

export type Client = {
  id: string;
  name: string;
  note?: string;
  color: string;
  createdAt: string;
};

export type Task = {
  id: string;
  title: string;
  clientId: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
};

export type RotinaData = {
  clients: Client[];
  tasks: Task[];
};

export const CLIENT_COLORS = [
  "#0F766E",
  "#B45309",
  "#1D4ED8",
  "#BE123C",
  "#4338CA",
  "#047857",
  "#C2410C",
  "#0E7490",
] as const;
