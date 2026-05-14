// src/components/CustomInput.tsx
import { TextInput, StyleSheet, View, Text } from 'react-native';

interface Props {
  label: string;
  placeholder: string;
  secure?: boolean;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: 'default' | 'email-address' | 'numeric'; // Mejora la UX
}

export const CustomInput = ({ label, placeholder, secure, value, onChangeText, keyboardType }: Props) => (
  <View style={styles.container}>
    <Text style={styles.label}>{label}</Text>
    <TextInput 
      style={styles.input} 
      placeholder={placeholder} 
      secureTextEntry={secure}
      value={value}
      onChangeText={onChangeText}
      keyboardType={keyboardType || 'default'}
      autoCapitalize="none" // Útil para emails
    />
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: 15 },
  label: { fontWeight: '600', marginBottom: 5, color: '#333' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, backgroundColor: '#fff' }
});