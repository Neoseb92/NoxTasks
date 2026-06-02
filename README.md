# Nox Tasks — Mobile App

Aplicación móvil de gestión de tareas construida con React Native y Expo, conectada a un backend propio en Quarkus desplegado en Google Cloud Run.

---

## Tecnologías utilizadas

### Frontend

- **React Native + Expo** — Framework principal para desarrollo móvil
- **Expo Router** — Navegación basada en archivos (file-based routing)
- **Gluestack UI + NativeWind (Tailwind CSS)** — Sistema de diseño y estilos
- **Context API** — Manejo de estado global
- **Axios** — Cliente HTTP con instancia personalizada e interceptors

### Backend y autenticación

- **Firebase Authentication** — Gestión de identidades y sesión persistente
- **Java + Quarkus** — API RESTful de alto rendimiento
- **MySQL** — Base de datos relacional
- **Google Cloud Run** — Infraestructura y despliegue del backend

---

## Arquitectura de autenticación

1. El usuario ingresa credenciales → Firebase los valida y devuelve un JWT
2. El JWT se adjunta automáticamente en cada petición via Axios interceptor (`Authorization: Bearer <token>`)
3. El backend Quarkus verifica la firma del token, extrae la identidad del usuario y responde con los datos protegidos

---

## Pantallas de la aplicación

- **Login** — Autenticación con Firebase
- **Home** — Grid de listas de tareas con búsqueda
- **Detalle de lista** — Tareas de una lista con CRUD completo
- **Crear / Editar lista** — Modal con selector de color e ícono
- **Crear / Editar tarea** — Modal con prioridad y fecha de entrega
- **Búsqueda** — Búsqueda por listas y tareas
- **Perfil** — Información de usuario y cierre de sesión
- **About** — Descripción del proyecto

---

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# URL del backend
EXPO_PUBLIC_API_URL=https://tu-backend-quarkus.run.app

# Firebase
EXPO_PUBLIC_FIREBASE_API_KEY=tu_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=tu_proyecto_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
EXPO_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
```

---

## Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo
npx expo start
```

Luego escanea el QR con la app **Expo Go** (Android/iOS) o presiona `i` para el simulador de iOS / `a` para Android.

---

## Links

| Recurso            | URL                                                         |
| ------------------ | ----------------------------------------------------------- |
| Backend deployado  | https://todo-backend-88437624090.us-central1.run.app        |
| Health check       | https://todo-backend-88437624090.us-central1.run.app/status |
| Repositorio GitHub | https://github.com/Neoseb92/NOXTasksS                       |
| Video demostrativo | https://drive.google.com/file/d/1CMiftSWjiHC2U4Z4C42LMISCaNQHiQyK/view?usp=sharing |

---

## Usuarios de prueba

| Email           | Contraseña    |
| --------------- | ------------- |
| cesarb@expo.com | Vamosporel50! |
