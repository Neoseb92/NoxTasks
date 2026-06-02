import { TaskList } from "@/types/TaskList";
import { api } from "./api";

// Interfaz para lo que espera tu backend al crear (basado en tus docs)
export interface CreateListPayload {
  title: string;
  description?: string;
  category?: string;
  color?: string;
  icon?: string;
}

// 🟢 GET: Obtener listas
export const getLists = async (): Promise<TaskList[]> => {
  const response = await api.get<TaskList[]>("/task-lists");

  return response.data.map((list) => ({
    ...list,
    progress: 0,
    completedCount: 0,
    taskCount: 0,
  }));
};

// 🟢 POST: Crear Lista
export const createList = async (
  listData: CreateListPayload,
): Promise<TaskList> => {
  // Disparamos el POST a Quarkus
  const response = await api.post<TaskList>("/task-lists", listData);

  // Tu backend devuelve la lista recién creada con su ID real y fechas
  const newList = response.data;

  // Le agregamos los contadores temporales para la UI
  return {
    ...newList,
    progress: 0,
    completedCount: 0,
    taskCount: 0,
  };
};

// 🟢 DELETE: Eliminar Lista
export const deleteList = async (id: string): Promise<void> => {
  // Disparamos el DELETE a Quarkus
  await api.delete(`/task-lists/${id}`);
};

// 🟢 GET: Buscar listas por título
export const searchLists = async (query: string): Promise<TaskList[]> => {
  // Disparamos la búsqueda con el parámetro 'q'
  const response = await api.get<TaskList[]>(`/task-lists/search?q=${query}`);

  return response.data.map((list) => ({
    ...list,
    progress: 0,
    completedCount: 0,
    taskCount: 0,
  }));
};

// 🟢 PUT: Actualizar una Lista existente (nombre, icono, color, etc.)
export const updateList = async (
  id: string,
  updates: Partial<CreateListPayload>,
): Promise<TaskList> => {
  const response = await api.put<TaskList>(`/task-lists/${id}`, updates);

  // Retornamos la lista actualizada con contadores en 0 para no romper la UI
  return {
    ...response.data,
    progress: 0,
    completedCount: 0,
    taskCount: 0,
  };
};
