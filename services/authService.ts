import { auth } from "@/config/firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { api } from "./api"; // <-- Importamos nuestro cliente Axios

// Login con email y password
export const login = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    // Ya no guardamos el token a mano, Firebase ya lo tiene en su estado interno
    return { user: userCredential.user };
  } catch (error: any) {
    throw new Error(getFirebaseErrorMessage(error.code));
  }
};

// 🟢 POST: Sincronizar usuario de Firebase con MySQL (Quarkus)
export const syncUserWithBackend = async (firebaseToken: string) => {
  // Le mandamos el token al endpoint unificado para que registre el ingreso/creación
  const response = await api.post("/auth/login", { token: firebaseToken });
  return response.data;
};

// Logout
export const logout = async () => {
  await signOut(auth);
};

// Mensajes de error legibles
export const getFirebaseErrorMessage = (code: string): string => {
  switch (code) {
    case "auth/invalid-email":
      return "Invalid email address";
    case "auth/user-not-found":
      return "No account found with this email";
    case "auth/wrong-password":
      return "Incorrect password";
    case "auth/too-many-requests":
      return "Too many attempts. Try again later";
    case "auth/invalid-credential":
      return "Invalid credentials";
    default:
      return "Something went wrong. Please try again";
  }
};
