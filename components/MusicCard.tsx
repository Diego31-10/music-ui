import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface MusicCardProps {
  title: string;
  artist: string;
  icon?: string;
  onPress?: () => void;
}

export default function MusicCard({
  title,
  artist,
  icon = 'musical-note',
  onPress,
}: MusicCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-gray-800 rounded-lg p-4 mb-3 flex-row items-center"
    >
      <View className="bg-green-500 rounded-lg p-3 mr-4">
        <Ionicons name={icon as any} size={24} color="black" />
      </View>
      <View className="flex-1">
        <Text className="text-white font-semibold">{title}</Text>
        <Text className="text-gray-400 text-sm">{artist}</Text>
      </View>
      <Ionicons name="play-circle" size={32} color="#1DB954" />
    </TouchableOpacity>
  );
}