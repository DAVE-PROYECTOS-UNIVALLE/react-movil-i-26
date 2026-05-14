/**
 * src/features/home/HomeScreen.tsx
 * 
 * Pantalla Principal: Se renderiza solo cuando existe un objeto 'user' 
 * activo en el AuthContext. Muestra el perfil capturado durante el registro.
 */

import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useAuth } from '../../core/context/AuthContext';
import { LogOut } from 'lucide-react-native';

export const HomeScreen = () => {
  /**
   * Extraemos 'user' para mostrar los datos y 'signOut' para 
   * limpiar el estado global de la aplicación.
   */
  const { user, signOut } = useAuth();

  return (
    <View style={styles.container}>
      {/* Tarjeta de Perfil: Contenedor visual elevado */}
      <View style={styles.card}>
        
        {/** 
         * Renderizado Condicional: 
         * Solo intenta mostrar la imagen si 'photoUri' existe.
         * La URI proviene del sistema de archivos local del dispositivo.
         */}
        {user?.photoUri && (
          <Image 
            source={{ uri: user.photoUri }} 
            style={styles.img} 
          />
        )}

        {/* Muestra el email del usuario recuperado del contexto */}
        <Text style={styles.email}>{user?.email}</Text>

        {/**
         * Botón de Salida:
         * Al presionar, se ejecuta signOut(), el cual pone user en null.
         * El RootNavigator en App.tsx detecta el cambio y desmonta 
         * automáticamente esta pantalla.
         */}
        <TouchableOpacity style={styles.btn} onPress={signOut}>
          <LogOut color="#fff" size={18} />
          <Text style={styles.btnText}>SALIR</Text>
        </TouchableOpacity>
        
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 20,
    backgroundColor: '#f1f5f9' // Color de fondo suave para resaltar la tarjeta
  },
  card: { 
    backgroundColor: '#fff', 
    padding: 30, 
    borderRadius: 20, 
    alignItems: 'center', 
    /** elevation: Propiedad nativa de Android para generar sombras */
    elevation: 10,
    /** shadow: Propiedades equivalentes para iOS */
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10
  },
  img: { 
    width: 120, 
    height: 120, 
    borderRadius: 60, // Hace que la imagen sea circular
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#e2e8f0'
  },
  email: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#334155', 
    marginBottom: 20 
  },
  btn: { 
    backgroundColor: '#ef4444', // Rojo semántico para acciones de cierre/peligro
    flexDirection: 'row', 
    padding: 12, 
    borderRadius: 10, 
    width: '100%', 
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    marginLeft: 8 
  }
});