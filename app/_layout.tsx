import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import "@/global.css";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { AppProvider } from "@/store/AppContext";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import type { Href } from "expo-router";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "react-native-reanimated";

// 1. Importamos nuestro Contexto
import { AuthProvider, useAuth } from "@/context/AuthContext";

const LOGIN_ROUTE: Href = { pathname: "/login" };
const TABS_ROUTE: Href = { pathname: "/(tabs)" };

export const unstable_settings = {
  anchor: "(tabs)",
};

// 2. Componente interno que maneja la navegación protegida
// 2. Componente interno que maneja la navegación protegida
function InitialLayout() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    if (isLoading) return;

    // Evaluamos si el usuario está en la pantalla de login
    const inLoginScreen = segments[0] === "login";

    if (!user && !inLoginScreen) {
      // Si NO hay usuario y trata de entrar a la app (tabs, modal, etc.)
      router.replace(LOGIN_ROUTE);
    } else if (user && inLoginScreen) {
      // Si SÍ hay usuario y trata de volver a la pantalla de login
      router.replace(TABS_ROUTE);
    }
    // ¡Magia! Si hay usuario y va a '/modal', ninguna regla choca y lo deja pasar.
  }, [user, isLoading, segments]);

  if (isLoading) return null;

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      {/* El modal ahora sí podrá renderizarse sin que el layout lo expulse */}
      <Stack.Screen
        name="modal"
        options={{ presentation: "modal", title: "Modal" }}
      />
      <Stack.Screen
        name="task-modal"
        options={{ presentation: "modal", title: "Tarea" }}
      />
      <Stack.Screen
        name="profile-modal"
        options={{ presentation: "modal", title: "Perfil" }}
      />
    </Stack>
  );
}

// 3. El Layout principal que provee los contextos
export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GluestackUIProvider mode="light">
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        {/* Envolvemos la lógica de rutas con el AuthProvider */}
        <AuthProvider>
          <AppProvider>
            <InitialLayout />
          </AppProvider>
        </AuthProvider>
        <StatusBar style="auto" />
      </ThemeProvider>
    </GluestackUIProvider>
  );
}
