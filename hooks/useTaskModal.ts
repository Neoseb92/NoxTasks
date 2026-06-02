import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Platform } from "react-native";

// servicios y estado global
import { createTask, updateTask } from "@/services/tasksService";
import { useAppStore } from "@/store/AppContext";
import { Priority } from "@/types/Task";

export function useTaskModal() {
  const params = useLocalSearchParams();
  const listId = params.listId as string;
  const taskId = params.taskId as string;
  const isEditing = !!taskId;

  const { dispatch } = useAppStore();

  const [title, setTitle] = useState((params.initialTitle as string) || "");
  const [description, setDescription] = useState(
    (params.initialDesc as string) || "",
  );
  const [priority, setPriority] = useState<Priority>(
    (params.initialPriority as Priority) || "medium",
  );

  const [dueDate, setDueDate] = useState<Date | null>(
    params.initialDueDate
      ? new Date(params.initialDueDate as string)
      : new Date(),
  );
  const [showPicker, setShowPicker] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // manejador inteligente para moviles
  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError("El titulo de la tarea es obligatorio.");
      return;
    }
    if (!listId) return;

    try {
      setError(null);
      setLoading(true);

      const taskData = {
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate: dueDate ? dueDate.toISOString() : null,
      };

      if (isEditing) {
        const updatedTask = await updateTask(listId, taskId, taskData);
        dispatch({ type: "UPDATE_TASK", payload: updatedTask });
      } else {
        const newTask = await createTask(listId, taskData);
        dispatch({ type: "ADD_TASK", payload: newTask });
      }

      router.back();
    } catch (err) {
      console.error(err);
      setError("Ocurrio un error al guardar la tarea.");
    } finally {
      setLoading(false);
    }
  };

  const formattedDate = dueDate
    ? dueDate.toLocaleDateString("es-MX", {
        weekday: "short",
        day: "numeric",
        month: "short",
      })
    : "Sin fecha";

  return {
    isEditing,
    title,
    setTitle,
    description,
    setDescription,
    priority,
    setPriority,
    dueDate,
    setDueDate,
    showPicker,
    setShowPicker,
    loading,
    error,
    formattedDate,
    handleDateChange,
    handleSubmit,
  };
}
