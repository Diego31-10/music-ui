import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

interface LoginFormProps {
  onSwitchToRegister: () => void;
}

export default function LoginForm({ onSwitchToRegister }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.replace('./tabs/dashboard');
    }, 800);
  };

  return (
    <View className="w-full max-w-sm">
      <View className="mb-8 items-center">
        <View className="bg-green-500 rounded-full p-4 mb-4">
          <Ionicons name="musical-notes" size={40} color="black" />
        </View>
        <Text className="text-white text-3xl font-bold">Spotify</Text>
        <Text className="text-gray-400 text-sm mt-2">Diego Torres</Text>
      </View>

      <Text className="text-white text-2xl font-bold mb-6">Inicia Sesión</Text>

      <TextInput
        placeholder="Correo electrónico"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        className="bg-gray-800 text-white px-4 py-3 rounded-lg mb-4 border border-gray-700"
      />

      <TextInput
        placeholder="Contraseña"
        placeholderTextColor="#888"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        className="bg-gray-800 text-white px-4 py-3 rounded-lg mb-6 border border-gray-700"
      />

      <TouchableOpacity
        onPress={handleLogin}
        disabled={loading}
        className="bg-green-500 py-3 rounded-full mb-4"
      >
        <Text className="text-black font-bold text-center text-lg">
          {loading ? 'Iniciando...' : 'Inicia Sesión'}
        </Text>
      </TouchableOpacity>

      <View className="flex-row justify-center items-center">
        <Text className="text-gray-400">¿No tienes cuenta? </Text>
        <TouchableOpacity onPress={onSwitchToRegister}>
          <Text className="text-green-500 font-semibold">Regístrate</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}