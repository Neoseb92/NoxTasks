// context/AuthContext.tsx
import { User, onAuthStateChanged } from "firebase/auth";
import React, { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../config/firebase"; // Asegúrate de que la ruta coincida con tu estructura

// Definimos la forma de nuestro contexto
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
}

// Creamos el contexto con valores por defecto
const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
});

// Hook personalizado para consumir el contexto más fácil
export const useAuth = () => useContext(AuthContext);

// Proveedor del contexto que envolverá nuestra app
export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // onAuthStateChanged escucha cualquier cambio en la sesión (login, logout, expiración)
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false); // Ya terminamos de verificar el estado inicial
    });

    // Limpiamos el listener cuando el componente se desmonta
    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
