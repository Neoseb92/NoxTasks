import { Task } from "@/types/Task";
import { TaskList } from "@/types/TaskList";
import React, { createContext, ReactNode, useContext, useReducer } from "react";

// 1. Definimos la forma de nuestro "Cerebro"
interface AppState {
  lists: TaskList[];
  tasksByList: Record<string, Task[]>; // Un diccionario: { "idLista1": [tarea1, tarea2], "idLista2": [...] }
  listsLoaded: boolean;
}

const initialState: AppState = {
  lists: [],
  tasksByList: {},
  listsLoaded: false,
};

// 2. Definimos todas las acciones posibles que pueden alterar el cerebro
type Action =
  | { type: "SET_LISTS"; payload: TaskList[] }
  | { type: "ADD_LIST"; payload: TaskList }
  | { type: "DELETE_LIST"; payload: string }
  | { type: "UPDATE_LIST"; payload: TaskList }
  | { type: "SET_TASKS"; payload: { listId: string; tasks: Task[] } }
  | { type: "ADD_TASK"; payload: Task }
  | { type: "UPDATE_TASK"; payload: Task }
  | { type: "DELETE_TASK"; payload: { listId: string; taskId: string } }
  | { type: "CLEAR_DATA" }; // <-- AGREGADO: Para hacer el flush al cerrar sesión

// 3. El "Reducer": La función matemática que recibe el estado actual, una acción, y devuelve el nuevo estado
function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET_LISTS":
      return { ...state, lists: action.payload, listsLoaded: true };
    case "ADD_LIST":
      return { ...state, lists: [...state.lists, action.payload] };
    case "UPDATE_LIST":
      return {
        ...state,
        lists: state.lists.map((l) =>
          l.id === action.payload.id ? action.payload : l,
        ),
      };
    case "DELETE_LIST":
      return {
        ...state,
        lists: state.lists.filter((l) => l.id !== action.payload),
      };

    case "SET_TASKS":
      return {
        ...state,
        tasksByList: {
          ...state.tasksByList,
          [action.payload.listId]: action.payload.tasks,
        },
      };
    case "ADD_TASK": {
      const listTasks = state.tasksByList[action.payload.listId] || [];
      return {
        ...state,
        tasksByList: {
          ...state.tasksByList,
          [action.payload.listId]: [...listTasks, action.payload],
        },
      };
    }
    case "UPDATE_TASK": {
      const listTasks = state.tasksByList[action.payload.listId] || [];
      return {
        ...state,
        tasksByList: {
          ...state.tasksByList,
          [action.payload.listId]: listTasks.map((t) =>
            t.id === action.payload.id ? action.payload : t,
          ),
        },
      };
    }
    case "DELETE_TASK": {
      const listTasks = state.tasksByList[action.payload.listId] || [];
      return {
        ...state,
        tasksByList: {
          ...state.tasksByList,
          [action.payload.listId]: listTasks.filter(
            (t) => t.id !== action.payload.taskId,
          ),
        },
      };
    }
    case "CLEAR_DATA": // <-- AGREGADO: Regresamos el cerebro a su estado de fábrica
      return initialState;
    default:
      return state;
  }
}

// 4. Creamos el Contexto y el Provider
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// 5. Un Hook personalizado para usar el cerebro fácilmente en cualquier componente
export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppStore debe usarse dentro de un AppProvider");
  }
  return context;
}
