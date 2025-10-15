import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function NowPlayingScreen() {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setIsPlaying(true);
  }, []);

  return (
    <View className="flex-1 bg-gray-900 px-4 py-6 pt-12 justify-between">
      {/* Title */}
      <Text className="text-white text-2xl font-bold mb-8">Reproducción Actual</Text>

      {/* Album Art */}
      <View className="items-center flex-1 justify-center">
        <View className="w-48 h-48 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg mb-8 justify-center items-center">
          <Ionicons name="musical-note" size={80} color="white" />
        </View>

        {/* Song Info */}
        <Text className="text-white text-2xl font-bold text-center mb-2">
          Canción Ejemplo
        </Text>
        <Text className="text-gray-400 text-lg text-center mb-8">Artista Famoso</Text>

        {/* Progress Bar */}
        <View className="w-full bg-gray-700 h-1 rounded-full mb-2" />
        <View className="w-full flex-row justify-between mb-8">
          <Text className="text-gray-400 text-sm">0:00</Text>
          <Text className="text-gray-400 text-sm">0:00</Text>
        </View>
      </View>

      {/* Controls */}
      <View className="flex-row justify-around items-center mb-8">
        <TouchableOpacity>
          <Ionicons name="shuffle" size={24} color="#888" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="play-skip-back" size={32} color="white" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setIsPlaying(!isPlaying)}
          className="bg-green-500 rounded-full p-6"
        >
          <Ionicons
            name={isPlaying ? 'pause' : 'play'}
            size={48}
            color="black"
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="play-skip-forward" size={32} color="white" />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="repeat" size={24} color="#888" />
        </TouchableOpacity>
      </View>
    </View>
  );
}