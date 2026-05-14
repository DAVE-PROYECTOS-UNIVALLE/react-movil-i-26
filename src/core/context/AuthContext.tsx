/**
 * src/core/context/AuthContext.tsx
 * 
 * Este Contexto gestiona el estado de autenticación global.
 * En Clean Architecture, sirve como el puente entre la infraestructura (Login/Registro)
 * y el resto de la aplicación, permitiendo que cualquier componente conozca
 * la identidad del usuario actual sin pasar "props" manualmente.
 */

import React, { createContext, useState, useContext } from 'react';
import { User } from '../types';

/**
 * Definición de la interfaz del contexto.
 * Describe qué datos y funciones estarán disponibles globalmente.
 */
interface AuthContextData {
  /** Información del usuario actual. Si es null, el usuario no ha ingresado. */
  user: User | null;
  /** Función para establecer la sesión (usada tras un registro exitoso) */
  signIn: (email: string, photo: string) => void;
  /** Función para limpiar la sesión y regresar al flujo de registro */
  signOut: () => void;
}

/**
 * Creación del Contexto.
 * Se inicializa con un objeto vacío casteado para tipado fuerte.
 */
const AuthContext = createContext<AuthContextData>({} as AuthContextData);

/**
 * Proveedor del Contexto (AuthProvider).
 * Este componente debe envolver la raíz de la aplicación en App.tsx para que
 * todos los hijos tengan acceso al estado de autenticación.
 */
export const AuthProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  /** 
   * Estado persistente en memoria del usuario.
   * React re-renderizará la navegación automáticamente cuando este valor cambie.
   */
  const [user, setUser] = useState<User | null>(null);

  /**
   * signIn: Simula el proceso de entrada al sistema.
   * @param email Correo electrónico capturado.
   * @param photo URI de la imagen obtenida desde la cámara o galería.
   */
  const signIn = (email: string, photo: string) => {
    // Seteamos el objeto usuario cumpliendo con la interfaz 'User' definida en types.ts
    setUser({ email, photoUri: photo });
  };

  /**
   * signOut: Borra el estado del usuario.
   * Al ser 'null', el RootNavigator en App.tsx enviará al usuario de vuelta a 'Register'.
   */
  const signOut = () => setUser(null);

  return (
    /**
     * El 'Provider' distribuye el objeto con el estado y las funciones 
     * a través del árbol de componentes.
     */
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Hook personalizado (useAuth).
 * Facilita el acceso al contexto sin tener que importar 'useContext' y 'AuthContext' 
 * por separado en cada archivo.
 * 
 * @example
 * const { user, signOut } = useAuth();
 */
export const useAuth = () => useContext(AuthContext);