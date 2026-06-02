import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Platform } from "react-native";

// servicios y estado global
import { deleteList } from "@/services/listsService";
import {
    deleteTask,
    getTasksByList,
    updateTask,
} from "@/services/tasksService";
import { useAppStore } from "@/store/AppContext";
import { Task } from "@/types/Task";

export function useListDetails(id: string) {
  const { state, dispatch } = useAppStore();
  const [loading, setLoading] = useState(false);

  // buscamos la informacion de la lista en memoria
  const list = state.lists.find((l) => l.id === id);
  const tasks = state.tasksByList[id] || [];

  // calculos visuales
  const listColor = list?.color || "#2563EB";
  const completedCount = tasks.filter((t) => t.completed).length;
  const progress =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  // peticion get inicial
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const data = await getTasksByList(id);
        dispatch({ type: "SET_TASKS", payload: { listId: id, tasks: data } });
      } catch (error) {
        console.error("Error cargando las tareas:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTasks();
  }, [id, dispatch]);

  // acciones de las tareas
  const handleToggle = async (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    dispatch({
      type: "UPDATE_TASK",
      payload: { ...task, completed: !task.completed },
    });

    try {
      await updateTask(id, taskId, { completed: !task.completed });
    } catch (error) {
      dispatch({ type: "UPDATE_TASK", payload: task });
      console.error("Error al actualizar tarea:", error);
    }
  };

  const handleDeleteTask = async (taskToDelete: Task) => {
    try {
      await deleteTask(id, taskToDelete.id);
      dispatch({
        type: "DELETE_TASK",
        payload: { listId: id, taskId: taskToDelete.id },
      });
    } catch (error) {
      console.error("Error al eliminar la tarea:", error);
    }
  };

  // acciones de la lista
  const confirmDelete = async () => {
    try {
      await deleteList(id);
      dispatch({ type: "DELETE_LIST", payload: id });
      router.back();
    } catch (error) {
      console.error("Error al eliminar lista:", error);
    }
  };

  const handleDeleteList = () => {
    if (Platform.OS === "web") {
      const wantsToDelete = window.confirm(
        "¿Estas seguro de eliminar esta lista y todas sus tareas?",
      );
      if (wantsToDelete) confirmDelete();
    } else {
      Alert.alert(
        "Eliminar Lista",
        "¿Estas seguro? Esta accion no se puede deshacer.",
        [
          { text: "Cancelar", style: "cancel" },
          { text: "Eliminar", style: "destructive", onPress: confirmDelete },
        ],
      );
    }
  };

  // navegacion aislada
  const handleEditList = () => {
    if (list) {
      router.push({
        pathname: "/modal",
        params: {
          id: list.id,
          title: list.title,
          description: list.description,
          color: list.color,
          icon: list.icon,
        },
      });
    }
  };

  const handleEditTask = (task: Task) => {
    router.push({
      pathname: "/task-modal",
      params: {
        listId: id,
        taskId: task.id,
        initialTitle: task.title,
        initialDesc: task.description,
        initialPriority: task.priority || "medium",
      },
    });
  };

  const handleCreateTask = () => {
    router.push({
      pathname: "/task-modal",
      params: { listId: id },
    });
  };

  return {
    list,
    tasks,
    loading,
    listColor,
    completedCount,
    progress,
    handleToggle,
    handleDeleteTask,
    handleDeleteList,
    handleEditList,
    handleEditTask,
    handleCreateTask,
  };
}
