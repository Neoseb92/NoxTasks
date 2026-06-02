import { useState } from "react";

// servicios y configuracion
import { auth } from "@/config/firebase";
import { login, syncUserWithBackend } from "@/services/authService";

export function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorMsg("Por favor llena todos los campos");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");

    try {
      // 1. firebase valida el usuario y contrasena
      await login(email, password);

      // 2. extraemos al usuario actual que acaba de entrar
      const user = auth.currentUser;

      if (user) {
        // obtenemos el token forzando su actualizacion
        const token = await user.getIdToken(true);

        // imprimimos el token en la terminal para pruebas jeje
        console.log("\n================ TOKEN PARA POSTMAN ================");
        console.log(token);
        console.log("====================================================\n");

        // 3. sincronizamos  al usuario con quarkus y mysql
        await syncUserWithBackend(token);
      }

      // el layout nos redirigira automaticamente al detectar la sesion
    } catch (error: any) {
      setErrorMsg(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    isLoading,
    errorMsg,
    handleLogin,
  };
}
