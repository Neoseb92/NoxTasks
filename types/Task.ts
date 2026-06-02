// Extraemos la prioridad para poder importarla en otros archivos
export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  listId: string;
  title: string;
  description?: string;
  completed: boolean;
  priority?: Priority; // Usamos el tipo que acabamos de crear
  dueDate?: string | null;
  createdAt: string;
}
