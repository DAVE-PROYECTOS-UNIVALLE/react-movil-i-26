/**
 * core/types.ts
 * 
 * Este archivo centraliza las definiciones de tipos globales de la aplicación.
 * Siguiendo principios de Clean Architecture, actuamos sobre una "Fuente de Verdad"
 * única para evitar inconsistencias en el flujo de datos y la navegación.
 */

import { StackScreenProps } from '@react-navigation/stack';

/**
 * 1. Modelo de Dominio: Usuario
 * Representa la entidad mínima del usuario autenticado en el sistema.
 */
export interface User {
  /** Correo institucional o personal del usuario */
  email: string;
  /** 
   * URI de la imagen capturada. Es 'null' si el usuario aún no ha 
   * completado el registro fotográfico. 
   */
  photoUri: string | null;
}

/**
 * 2. Esquema de Navegación: RootStackParamList
 * Define las pantallas disponibles en el Stack principal y los parámetros que recibe cada una.
 * 
 * El uso de 'undefined' indica que la ruta no requiere parámetros de entrada.
 */
export type RootStackParamList = {
  /** Pantalla de captura de datos y fotografía inicial */
  Register: undefined;
  
  /** Pantalla principal post-autenticación */
  Home: undefined;
  
  /** Pantalla de acceso (reservada para futuras implementaciones de validación) */
  Login: undefined; 
};

/**
 * 3. Utilidades de Tipado para Props de Pantalla
 * 
 * Este tipo genérico permite tipar las 'props' de cada componente de pantalla (screen).
 * Proporciona autocompletado para 'navigation' y 'route'.
 * 
 * @example
 * export const RegisterScreen = ({ navigation }: RootStackProps<'Register'>) => { ... }
 */
export type RootStackProps<T extends keyof RootStackParamList> = 
  StackScreenProps<RootStackParamList, T>;