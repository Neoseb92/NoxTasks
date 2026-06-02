import { router } from "expo-router";
import { Alert, Platform } from "react-native";

// imports de logica,
import { auth } from "@/config/firebase";
import { logout } from "@/services/authService";
import { useAppStore } from "@/store/AppContext";

export function useAbout() {
  // logica de usuario de firebase,
  const user = auth.currentUser;
  const displayName =
    user?.displayName ?? user?.email?.split("@")[0] ?? "Scholar";
  const userInitial = displayName[0]?.toUpperCase() ?? "S";
  const email = user?.email ?? "";

  // conexion al estado global para limpiar datos al cerrar sesion,
  const { dispatch } = useAppStore();

  // funcion que maneja el proceso completo de logout,
  const executeLogout = async () => {
    try {
      await logout(); // matamos la sesion en firebase,
      dispatch({ type: "CLEAR_DATA" }); // se limpian las listas y tareas de la ram,
      router.replace("/login"); // se regresa a la pantalla de login,
    } catch (error) {
      console.error("Error al cerrar sesion:", error);
    }
  };

  // confirmacion y logout,
  const handleLogout = () => {
    if (Platform.OS === "web") {
      const wantsToSignOut = window.confirm(
        "¿Estas seguro de que quieres cerrar sesion?",
      );
      if (wantsToSignOut) executeLogout();
    } else {
      Alert.alert("Sign Out", "¿Estas seguro de que quieres cerrar sesion?", [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: () => executeLogout(),
        },
      ]);
    }
  };

  // regresamos solo lo que la vista necesita pintar o ejecutar,
  return {
    userInitial,
    displayName,
    email,
    handleLogout,
  };
}
