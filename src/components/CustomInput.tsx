/**
 * src/components/CustomInput.tsx
 * 
 * Componente de UI Atómica: Un campo de entrada de texto estandarizado.
 * Se utiliza para mantener la consistencia visual y funcional en todos los formularios
 * de la aplicación (Login, Registro, etc.).
 */

import { TextInput, StyleSheet, View, Text } from 'react-native';

/**
 * Propiedades del componente CustomInput
 */
interface Props {
  /** Etiqueta descriptiva que aparece arriba del campo */
  label: string;
  
  /** Texto de ayuda que aparece dentro del campo cuando está vacío */
  placeholder: string;
  
  /** Si es 'true', oculta el texto (útil para contraseñas) */
  secure?: boolean;
  
  /** Valor actual del input (proveniente del estado del padre) */
  value: string;
  
  /** Función que se dispara cada vez que el usuario escribe */
  onChangeText: (text: string) => void;
  
  /** 
   * Tipo de teclado que se desplegará. 
   * 'email-address' optimiza el teclado con el símbolo '@' 
   */
  keyboardType?: 'default' | 'email-address' | 'numeric';
}

/**
 * CustomInput: Un wrapper sobre el TextInput nativo de React Native.
 */
export const CustomInput = ({ 
  label, 
  placeholder, 
  secure, 
  value, 
  onChangeText, 
  keyboardType 
}: Props) => (
  <View style={styles.container}>
    {/* Etiqueta del campo */}
    <Text style={styles.label}>{label}</Text>
    
    <TextInput 
      style={styles.input} 
      placeholder={placeholder} 
      secureTextEntry={secure}
      value={value}
      onChangeText={onChangeText}
      /** Si no se provee keyboardType, por defecto usa el teclado estándar */
      keyboardType={keyboardType || 'default'}
      /** 
       * autoCapitalize="none" es crucial en campos de email o usuarios 
       * para evitar errores de validación por mayúsculas automáticas. 
       */
      autoCapitalize="none"
      /** Mejora la accesibilidad y claridad del placeholder en temas claros */
      placeholderTextColor="#888"
    />
  </View>
);

/**
 * Estilos del componente
 * Se utiliza StyleSheet para optimizar el rendimiento de renderizado en dispositivos nativos.
 */
const styles = StyleSheet.create({
  container: { 
    marginBottom: 15, 
    width: '100%' 
  },
  label: { 
    fontWeight: '600', 
    marginBottom: 5, 
    color: '#333' 
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 12, 
    borderRadius: 8, 
    backgroundColor: '#fff',
    fontSize: 16, // Tamaño de fuente legible para evitar zoom automático en iOS
    color: '#000'
  }
});