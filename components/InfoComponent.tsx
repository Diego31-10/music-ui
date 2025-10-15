import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function InfoComponent() {
  return (
    <View>
      <Text className="text-white text-xl font-bold mb-4">ℹ️ Información Musical</Text>

      <View className="bg-gray-800 rounded-lg p-4 mb-4">
        <View className="flex-row items-center mb-2">
          <Ionicons name="musical-notes" size={24} color="#1DB954" />
          <Text className="text-white font-semibold ml-2">Top Artistas</Text>
        </View>
        <Text className="text-gray-400">Descubre los artistas más escuchados</Text>
      </View>

      <View className="bg-gray-800 rounded-lg p-4 mb-4">
        <View className="flex-row items-center mb-2">
          <Ionicons name="heart" size={24} color="#1DB954" />
          <Text className="text-white font-semibold ml-2">Canciones Favoritas</Text>
        </View>
        <Text className="text-gray-400">Tu colección de canciones guardadas</Text>
      </View>

      <View className="bg-gray-800 rounded-lg p-4">
        <View className="flex-row items-center mb-2">
          <Ionicons name="list" size={24} color="#1DB954" />
          <Text className="text-white font-semibold ml-2">Playlists</Text>
        </View>
        <Text className="text-gray-400">Tus playlists personalizadas</Text>
      </View>
    </View>
  );
}