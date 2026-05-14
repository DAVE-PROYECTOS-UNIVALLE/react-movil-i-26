// src/core/types.ts

// 1. Definición del modelo de usuario
export interface User {
  email: string;
  photoUri: string | null;
}

// 2. Definición de las rutas de navegación (Navegación por Stack)
// Usamos un solo Type para el RootStack ya que tu App.tsx 
// maneja la lógica condicional dentro de un mismo Navigator.
export type RootStackParamList = {
  Register: undefined;
  Home: undefined;
  Login: undefined; // Opcional por si lo implementas luego
};

// 3. (Opcional) Si quieres ser muy estricto con los tipos de React Navigation
import { StackScreenProps } from '@react-navigation/stack';

export type RootStackProps<T extends keyof RootStackParamList> = 
  StackScreenProps<RootStackParamList, T>;