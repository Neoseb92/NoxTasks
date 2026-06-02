import { router } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";

// servicios y estado global
import { globalSearch } from "@/services/searchService";
import { deleteTask, updateTask } from "@/services/tasksService";
import { useAppStore } from "@/store/AppContext";
import { Task } from "@/types/Task";
import { TaskList } from "@/types/TaskList";

export function useSearch() {
  // definimos los estados principales
  const [query, setQuery] = useState("");
  const [lists, setLists] = useState<TaskList[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { dispatch } = useAppStore();

  // funcion central para buscar en el backend
  const performSearch = useCallback(async (q: string) => {
    if (!q.trim()) {
      setLists([]);
      setTasks([]);
      setTotalResults(0);
      return;
    }

    try {
      setLoading(true);
      const results = await globalSearch(q);
      setLists(results.taskLists);
      setTasks(results.tasks);
      setTotalResults(results.totalResults);
    } catch (error) {
      console.error("Error en la busqueda global:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  // efecto para el debounce
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => performSearch(query), 400);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, performSearch]);

  const hasResults = totalResults > 0;
  const hasQuery = query.trim().length > 0;

  // acciones de las tareas
  const handleToggleTask = async (task: Task) => {
    try {
      const updated = await updateTask(task.listId, task.id, {
        completed: !task.completed,
      });
      dispatch({ type: "UPDATE_TASK", payload: updated });
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
    } catch (error) {
      console.error("Error al actualizar tarea:", error);
    }
  };

  const handleDeleteTask = async (task: Task) => {
    try {
      await deleteTask(task.listId, task.id);
      dispatch({
        type: "DELETE_TASK",
        payload: { listId: task.listId, taskId: task.id },
      });
      setTasks((prev) => prev.filter((t) => t.id !== task.id));
    } catch (error) {
      console.error("Error al borrar tarea:", error);
    }
  };

  const handleEditTask = (task: Task) => {
    router.push({
      pathname: "/task-modal",
      params: {
        listId: task.listId,
        taskId: task.id,
        initialTitle: task.title,
        initialDesc: task.description || "",
        initialPriority: task.priority || "medium",
        initialDueDate: task.dueDate || "",
      },
    });
  };

  // retornamos todo lo que la vista necesita
  return {
    query,
    setQuery,
    lists,
    tasks,
    loading,
    hasResults,
    hasQuery,
    handleToggleTask,
    handleDeleteTask,
    handleEditTask,
  };
}
