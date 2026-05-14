// App.tsx
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthProvider, useAuth } from './src/core/context/AuthContext';
import { RegisterScreen } from './src/features/auth/RegistrerScreen'; 
import { HomeScreen } from './src/features/home/HomeScreen';
import { RootStackParamList } from './src/core/types';

const Stack = createStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  const { user } = useAuth();
  
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      {!user ? (
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
          options={{ title: 'Crear Cuenta' }} 
        />
      ) : (
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Inicio' }} 
        />
      )}
    </Stack.Navigator>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}