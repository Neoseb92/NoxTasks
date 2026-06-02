import { Priority, Task } from "@/types/Task";
import { api } from "./api";

export interface CreateTaskPayload {
  title: string;
  description?: string;
  priority?: Priority;
  dueDate?: string | null;
}

// Función auxiliar para traducir el JSON del backend al formato que usa tu Frontend
const mapBackendToFrontendTask = (backendTask: any): Task => ({
  ...backendTask,
  completed: backendTask.isCompleted, // Traducimos 'isCompleted' (BD) a 'completed' (UI)
});

// 🟢 GET: Obtener todas las tareas de una lista específica
export const getTasksByList = async (listId: string): Promise<Task[]> => {
  const response = await api.get(`/task-lists/${listId}/tasks`);
  return response.data.map(mapBackendToFrontendTask);
};

// 🟢 POST: Crear una nueva tarea en una lista
export const createTask = async (
  listId: string,
  taskData: CreateTaskPayload,
): Promise<Task> => {
  // Preparamos los datos tal como los espera tu API en Quarkus
  const payload = {
    ...taskData,
    isCompleted: false, // Por defecto una tarea nueva no está completada
  };

  const response = await api.post(`/task-lists/${listId}/tasks`, payload);
  return mapBackendToFrontendTask(response.data);
};

// 🟢 PUT: Actualizar una tarea existente (completarla, cambiar fecha, etc.)
export const updateTask = async (
  listId: string,
  taskId: string,
  updates: Partial<Task>,
): Promise<Task> => {
  // Traducimos 'completed' a 'isCompleted' antes de enviarlo al backend
  const payload: any = { ...updates };
  if (payload.completed !== undefined) {
    payload.isCompleted = payload.completed;
    delete payload.completed; // Borramos la propiedad vieja para no confundir al backend
  }

  const response = await api.put(
    `/task-lists/${listId}/tasks/${taskId}`,
    payload,
  );
  return mapBackendToFrontendTask(response.data);
};

// 🟢 DELETE: Eliminar una tarea
export const deleteTask = async (
  listId: string,
  taskId: string,
): Promise<void> => {
  await api.delete(`/task-lists/${listId}/tasks/${taskId}`);
};

// 🟢 GET: Buscar tareas por título dentro de una lista
export const searchTasks = async (
  listId: string,
  query: string,
): Promise<Task[]> => {
  const response = await api.get(
    `/task-lists/${listId}/tasks/search?q=${query}`,
  );
  return response.data.map(mapBackendToFrontendTask);
};
