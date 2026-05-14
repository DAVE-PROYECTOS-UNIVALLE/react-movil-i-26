// src/features/auth/RegistrerScreen.tsx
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
  const [email, setEmail] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const { signIn } = useAuth();

  const handlePickImage = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Seguridad", "Permiso denegado por el sistema.");
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.3, // Calidad baja para asegurar que Android no mate el proceso
      });

      if (!result.canceled && result.assets && result.assets[0].uri) {
        setImage(result.assets[0].uri); 
      }
    } catch (e) {
      console.error(e);
      Alert.alert("Error Nativo", "Incompatibilidad de módulos detectada.");
    }
  };

  const onRegister = () => {
    if (!email.trim() || !email.includes('@')) {
      Alert.alert("Validación", "Ingresa un email válido.");
      return;
    }
    if (!image) {
      Alert.alert("Validación", "La foto es obligatoria para el registro.");
      return;
    }
    signIn(email, image);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flex}
      keyboardVerticalOffset={Platform.OS === 'android' ? 100 : 0}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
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

          <CustomInput label="Email" placeholder="usuario@univalle.edu" value={email} onChangeText={setEmail} />
          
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
  scroll: { flexGrow: 1, justifyContent: 'center', backgroundColor: '#f5f7fa' },
  container: { padding: 30 },
  avatarBox: { alignSelf: 'center', marginBottom: 30 },
  avatar: { width: 150, height: 150, borderRadius: 75, borderWidth: 3, borderColor: '#2563eb' },
  placeholder: { width: 150, height: 150, borderRadius: 75, backgroundColor: '#2563eb', justifyContent: 'center', alignItems: 'center' },
  photoText: { color: '#fff', fontSize: 10, fontWeight: 'bold', marginTop: 8 },
  button: { backgroundColor: '#2563eb', flexDirection: 'row', padding: 18, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold', marginLeft: 10 }
});