/**
 * src/features/auth/RegisterScreen.tsx
 * 
 * Módulo de Registro: Gestiona la captura de credenciales y datos biométricos (foto).
 * Utiliza capacidades nativas del dispositivo a través de Expo SDK 54.
 */

import React, { useState } from 'react';
import { 
  View, StyleSheet, TouchableOpacity, Image, Text, Alert, 
  KeyboardAvoidingView, Platform, ScrollView 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Camera, UserPlus } from 'lucide-react-native';
import { CustomInput } from '../../components/CustomInput';
import { useAuth } from '../../core/context/AuthContext';

export const RegisterScreen = () => {
  // Estados locales para el formulario
  const [email, setEmail] = useState('');
  const [image, setImage] = useState<string | null>(null);
  
  // Acceso al método global de inicio de sesión
  const { signIn } = useAuth();

  /**
   * handlePickImage: Gestiona el acceso a la cámara nativa.
   * Incluye manejo de permisos y optimización de la imagen capturada.
   */
  const handlePickImage = async () => {
    try {
      // 1. Solicitud de permisos en tiempo de ejecución (Requisito Android/iOS)
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert("Seguridad", "Se requiere acceso a la cámara para el registro.");
        return;
      }

      // 2. Lanzamiento de la interfaz de la cámara
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true, // Permite al usuario recortar la imagen
        aspect: [1, 1],      // Fuerza un recorte cuadrado para el avatar
        quality: 0.3,        // Calidad reducida (0.3) para evitar consumo excesivo de RAM en Android
      });

      // 3. Procesamiento del resultado
      if (!result.canceled && result.assets && result.assets[0].uri) {
        setImage(result.assets[0].uri); 
      }
    } catch (e) {
      console.error(e);
      Alert.alert("Error Nativo", "No se pudo acceder a la cámara del dispositivo.");
    }
  };

  /**
   * onRegister: Valida los datos antes de persistirlos en el contexto global.
   */
  const onRegister = () => {
    // Validación básica de formato de email
    if (!email.trim() || !email.includes('@')) {
      Alert.alert("Validación", "Por favor, ingresa un correo electrónico institucional.");
      return;
    }
    
    // Validación de prueba de vida (fotografía)
    if (!image) {
      Alert.alert("Validación", "La fotografía es obligatoria para el registro de entrada.");
      return;
    }

    // Si todo es correcto, actualizamos el estado global
    signIn(email, image);
  };

  return (
    /**
     * KeyboardAvoidingView: Ajusta la vista automáticamente cuando el teclado 
     * se despliega, evitando que oculte los campos de entrada.
     */
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flex}
      keyboardVerticalOffset={Platform.OS === 'android' ? 100 : 0}
    >
      <ScrollView 
        contentContainerStyle={styles.scroll} 
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          
          {/* Sección de Fotografía/Avatar */}
          <TouchableOpacity onPress={handlePickImage} style={styles.avatarBox}>
            {image ? (
              <Image key={image} source={{ uri: image }} style={styles.avatar} />
            ) : (
              <View style={styles.placeholder}>
                <Camera color="#fff" size={40} />
                <Text style={styles.photoText}>CAPTURAR FOTO</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Campo de Texto Personalizado */}
          <CustomInput 
            label="Email" 
            placeholder="usuario@univalle.edu" 
            value={email} 
            onChangeText={setEmail}
            keyboardType="email-address" 
          />
          
          {/* Botón de Acción Principal */}
          <TouchableOpacity style={styles.button} onPress={onRegister}>
            <UserPlus color="#fff" size={20} />
            <Text style={styles.buttonText}>REGISTRAR ENTRADA</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { 
    flexGrow: 1, 
    justifyContent: 'center', 
    backgroundColor: '#f5f7fa' 
  },
  container: { padding: 30 },
  avatarBox: { 
    alignSelf: 'center', 
    marginBottom: 30 
  },
  avatar: { 
    width: 150, 
    height: 150, 
    borderRadius: 75, 
    borderWidth: 3, 
    borderColor: '#2563eb' 
  },
  placeholder: { 
    width: 150, 
    height: 150, 
    borderRadius: 75, 
    backgroundColor: '#2563eb', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  photoText: { 
    color: '#fff', 
    fontSize: 10, 
    fontWeight: 'bold', 
    marginTop: 8 
  },
  button: { 
    backgroundColor: '#2563eb', 
    flexDirection: 'row', 
    padding: 18, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 10 
  },
  buttonText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    marginLeft: 10 
  }
});