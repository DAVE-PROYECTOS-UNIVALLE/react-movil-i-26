// src/features/home/HomeScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useAuth } from '../../core/context/AuthContext';
import { LogOut } from 'lucide-react-native';

export const HomeScreen = () => {
  const { user, signOut } = useAuth();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {user?.photoUri && <Image source={{ uri: user.photoUri }} style={styles.img} />}
        <Text style={styles.email}>{user?.email}</Text>
        <TouchableOpacity style={styles.btn} onPress={signOut}>
          <LogOut color="#fff" size={18} />
          <Text style={styles.btnText}>SALIR</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  card: { backgroundColor: '#fff', padding: 30, borderRadius: 20, alignItems: 'center', elevation: 10 },
  img: { width: 120, height: 120, borderRadius: 60, marginBottom: 20 },
  email: { fontSize: 16, fontWeight: 'bold', color: '#334155', marginBottom: 20 },
  btn: { backgroundColor: '#ef4444', flexDirection: 'row', padding: 12, borderRadius: 10, width: '100%', justifyContent: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', marginLeft: 8 }
});