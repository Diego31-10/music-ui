import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface TabButtonProps {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  active: boolean;
  onPress: () => void;
}

export default function TabButton({ icon, label, active, onPress }: TabButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-1 flex-row items-center justify-center py-4 border-b-2"
      style={{
        borderBottomColor: active ? '#1DB954' : 'transparent',
      }}
    >
      <Ionicons
        name={icon}
        size={24}
        color={active ? '#1DB954' : '#888'}
      />
      <Text
        className={`ml-2 font-semibold ${active ? 'text-green-500' : 'text-gray-400'}`}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}
