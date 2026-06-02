import { auth } from "@/config/firebase";
import { logout } from "@/services/authService";
import { useAppStore } from "@/store/AppContext";
import { router } from "expo-router";
import { Alert, Platform } from "react-native";

export function useProfile() {
  const user = auth.currentUser;
  const displayName =
    user?.displayName ?? user?.email?.split("@")[0] ?? "Usuario";
  const userInitial = displayName[0]?.toUpperCase() ?? "U";
  const email = user?.email ?? "";

  const { dispatch } = useAppStore();

  const executeLogout = async () => {
    try {
      await logout();
      dispatch({ type: "CLEAR_DATA" });
      router.replace("/login");
    } catch (error) {
      console.error("Error al cerrar sesion:", error);
    }
  };

  const handleLogout = () => {
    if (Platform.OS === "web") {
      const wantsToSignOut = window.confirm(
        "¿Estas seguro de que quieres cerrar sesion?",
      );
      if (wantsToSignOut) executeLogout();
    } else {
      Alert.alert("Cerrar Sesion", "¿Estas seguro de que quieres salir?", [
        { text: "Cancelar", style: "cancel" },
        { text: "Salir", style: "destructive", onPress: () => executeLogout() },
      ]);
    }
  };

  return {
    userInitial,
    displayName,
    email,
    handleLogout,
  };
}
