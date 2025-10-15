import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [loadingStatus, setLoadingStatus] = useState('Cargando...');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingStatus('✓ Datos cargados correctamente');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-gray-900 px-4 py-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-6">⚙️ Configuración</Text>

      <View className="bg-gray-800 rounded-lg p-4 mb-4">
        <Text className="text-white font-semibold mb-2">🔊 Volumen</Text>
        <Text className="text-gray-400">Control de volumen de reproducción</Text>
      </View>

      <View className="bg-gray-800 rounded-lg p-4 mb-4">
        <Text className="text-white font-semibold mb-2">🎨 Tema</Text>
        <Text className="text-gray-400">Oscuro / Claro</Text>
      </View>

      <View className="bg-gray-800 rounded-lg p-4 mb-4">
        <Text className="text-white font-semibold mb-2">👤 Perfil</Text>
        <Text className="text-gray-400">Editar información personal</Text>
      </View>

      <View className="bg-gray-800 rounded-lg p-4 mb-4">
        <View className="flex-row items-center mb-2">
          <Ionicons name="information-circle" size={24} color="#1DB954" />
          <Text className="text-white font-semibold ml-2">Versión</Text>
        </View>
        <Text className="text-gray-400">1.0.0</Text>
      </View>

      <View className="bg-gray-800 rounded-lg p-4 mb-4">
        <View className="flex-row items-center mb-2">
          <Ionicons name="checkmark-circle" size={24} color="#1DB954" />
          <Text className="text-white font-semibold ml-2">Estado</Text>
        </View>
        <Text className="text-gray-400">{loadingStatus}</Text>
      </View>

      <View className="bg-gray-800 rounded-lg p-4">
        <View className="flex-row items-center mb-2">
          <Ionicons name="code-slash" size={24} color="#1DB954" />
          <Text className="text-white font-semibold ml-2">Tech Stack</Text>
        </View>
        <Text className="text-gray-400">Expo • React Native • TypeScript</Text>
        <Text className="text-gray-400">Tailwind CSS • Expo Router</Text>
      </View>
    </View>
  );
}