export interface TaskList {
  id: string;
  title: string;
  description?: string; // El signo de interrogación lo hace opcional
  category?: string; // Ej. "CORE SCIENCE", "HUMANITIES"
  icon: string; // Ej. "book", "flask"
  color?: string; // Hexadecimal, ej. "#2563EB"
  progress?: number; // Porcentaje de 0 a 100
  completedCount: number;
  taskCount: number;
}
