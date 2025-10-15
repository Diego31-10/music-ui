import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-black justify-center items-center px-4">
      <Text className="text-white text-4xl font-bold mb-4">404</Text>
      <Text className="text-gray-400 text-lg mb-8 text-center">
        Oops, esta pantalla no existe
      </Text>
      <TouchableOpacity
        onPress={() => router.replace('/')}
        className="bg-green-500 px-8 py-3 rounded-full"
      >
        <Text className="text-black font-bold text-lg">Volver al Inicio</Text>
      </TouchableOpacity>
    </View>
  );
}
