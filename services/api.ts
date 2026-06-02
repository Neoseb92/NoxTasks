import { auth } from "@/config/firebase";
import axios from "axios";
import { Alert, Platform } from "react-native";

// Función inteligente combinada con variables de entorno
const getApiUrl = () => {
  // 1. Prioridad máxima: La variable del archivo .env (Tu Google Cloud Run)
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }

  // 2. Plan de rescate: Lógica local
  if (Platform.OS === "android") {
    return "http://10.0.2.2:8080"; // Código mágico de Android
  }
  return "http://localhost:8080"; // Web y Simulador de iOS
};

export const api = axios.create({
  baseURL: getApiUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor de Peticiones (Inyectar el Token)
api.interceptors.request.use(
  async (config) => {
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        const token = await currentUser.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error("Error al obtener el token de Firebase:", error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Interceptor de Respuestas (Manejo Global de Errores)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      // Error de red: El backend está apagado, no hay internet, o la IP es incorrecta
      const errorMsg =
        "No se pudo conectar al servidor. Verifica tu conexión o asegúrate de que el backend esté corriendo.";

      if (Platform.OS === "web") {
        window.alert(errorMsg);
      } else {
        Alert.alert("Error de Conexión", errorMsg);
      }
    }
    return Promise.reject(error);
  },
);
