/**
 * App.tsx
 * 
 * Punto de entrada principal de la aplicación.
 * Aquí se configuran los proveedores de contexto y la estructura base de navegación.
 */

// 1. IMPORTACIÓN CRÍTICA: Gesture Handler debe ir en la primera línea.
// Es necesario para que el Stack Navigator funcione correctamente en Android.
import 'react-native-gesture-handler';

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Importación de Capas: Core (Lógica/Estado) y Features (UI)
import { AuthProvider, useAuth } from './src/core/context/AuthContext';
import { RegisterScreen } from './src/features/auth/RegistrerScreen'; 
import { HomeScreen } from './src/features/home/HomeScreen';
import { RootStackParamList } from './src/core/types';

/**
 * Creación del Stack Navigator con Tipado Fuerte.
 * Al pasar <RootStackParamList>, TypeScript validará que los nombres de las 
 * pantallas y sus parámetros sean correctos en toda la app.
 */
const Stack = createStackNavigator<RootStackParamList>();

/**
 * RootNavigator: El motor de decisión de la App.
 * Este componente observa el estado de autenticación y decide qué stack mostrar.
 */
const RootNavigator = () => {
  // Consumimos el estado global del usuario
  const { user } = useAuth();
  
  return (
    /**
     * Navegación Condicional (Patrón Recomendado):
     * En lugar de navegar manualmente con navigation.navigate('Home'),
     * React Navigation desmonta automáticamente el stack de registro 
     * cuando el objeto 'user' deja de ser null.
     */
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      {!user ? (
        // Stack de Autenticación (Usuario no logueado)
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
          options={{ 
            title: 'Crear Cuenta',
            headerTitleAlign: 'center' 
          }} 
        />
      ) : (
        // Stack de Aplicación (Usuario logueado)
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ 
            title: 'Inicio',
            headerLeft: () => null, // Evita que el usuario regrese al registro con el botón atrás
          }} 
        />
      )}
    </Stack.Navigator>
  );
};

/**
 * Componente Raíz: Configura el entorno de la App.
 */
export default function App() {
  return (
    /**
     * AuthProvider: Envuelve toda la app para que el estado de 
     * autenticación persista en cualquier pantalla.
     */
    <AuthProvider>
      {/** 
       * NavigationContainer: Gestiona el historial y el estado 
       * de la navegación en el dispositivo. 
       */}
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}