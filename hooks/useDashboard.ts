import { useCallback, useEffect, useMemo, useState } from "react";

// servicios y configuraciones
import { auth } from "@/config/firebase";
import { getLists } from "@/services/listsService";
import { getTasksByList } from "@/services/tasksService";
import { useAppStore } from "@/store/AppContext";

export function useDashboard() {
  // ogica de usuario de firebase
  const user = auth.currentUser;
  const displayName =
    user?.displayName ?? user?.email?.split("@")[0] ?? "Usuario";
  const userInitial = displayName[0]?.toUpperCase() ?? "U";

  // conexion al cerebro global y estados locales
  const { state, dispatch } = useAppStore();
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // peticion get inicial optimizada con promesas en paralelo
  useEffect(() => {
    const fetchInitialData = async () => {
      if (state.listsLoaded) return;

      try {
        setLoading(true);
        const listsData = await getLists();
        dispatch({ type: "SET_LISTS", payload: listsData });

        // ejecutamos todas las peticiones de tareas al mismo tiempo
        await Promise.all(
          listsData.map(async (list) => {
            const tasksData = await getTasksByList(list.id);
            dispatch({
              type: "SET_TASKS",
              payload: { listId: list.id, tasks: tasksData },
            });
          }),
        );
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [state.listsLoaded, dispatch]);

  // funcion de recarga manual , gracias claude
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const listsData = await getLists();
      dispatch({ type: "SET_LISTS", payload: listsData });

      await Promise.all(
        listsData.map(async (list) => {
          const tasksData = await getTasksByList(list.id);
          dispatch({
            type: "SET_TASKS",
            payload: { listId: list.id, tasks: tasksData },
          });
        }),
      );
    } catch (error) {
      console.error("Error al refrescar los datos:", error);
    } finally {
      setRefreshing(false);
    }
  }, [dispatch]);

  // calculos pesados memorizados (solo se recalculan si cambian las tareas),
  const dueTodayTasks = useMemo(() => {
    const allTasks = Object.values(state.tasksByList).flat();
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;

    return allTasks.filter((task) => {
      if (task.completed) return false;
      if (!task.dueDate) return false;

      const taskDate = new Date(task.dueDate);
      const taskDateStr = `${taskDate.getFullYear()}-${taskDate.getMonth()}-${taskDate.getDate()}`;

      return taskDateStr === todayStr;
    });
  }, [state.tasksByList]);

  // regresamos todo lo que la vista necesita pintar
  return {
    userInitial,
    lists: state.lists,
    loading,
    refreshing,
    onRefresh,
    dueTodayTasks,
  };
}
