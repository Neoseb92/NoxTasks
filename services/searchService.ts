import { Task } from "@/types/Task";
import { TaskList } from "@/types/TaskList";
import { api } from "./api";

// Representa exactamente tu SearchResultDto de Java
export interface SearchResponse {
  query: string;
  totalResults: number;
  taskLists: TaskList[];
  tasks: Task[];
}

export const globalSearch = async (query: string): Promise<SearchResponse> => {
  // Disparamos la petición a tu nuevo endpoint unificado
  const response = await api.get(`/search?q=${query}`);
  const data = response.data;

  // Traducimos los datos al instante para que Gluestack los renderice sin problemas
  return {
    query: data.query,
    totalResults: data.totalResults,

    // Inyectamos los contadores en 0 para las tarjetas de listas
    taskLists: data.taskLists.map((list: any) => ({
      ...list,
      progress: 0,
      completedCount: 0,
      taskCount: 0,
    })),

    // Traducimos el 'isCompleted' de MySQL al 'completed' de React Native
    tasks: data.tasks.map((task: any) => ({
      ...task,
      completed: task.isCompleted,
    })),
  };
};
