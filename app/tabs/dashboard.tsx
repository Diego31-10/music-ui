import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import TabButton from '@/components/TabButton';
import InfoComponent from '@/components/InfoComponent';
import TipoMusicaComponent from '@/components/TipoMusicaComponent';

export default function DashboardScreen() {
  const [activeInternalTab, setActiveInternalTab] = useState('musica');

  const renderInternalTabContent = () => {
    switch (activeInternalTab) {
      case 'musica':
        return <TipoMusicaComponent />;
      case 'info':
        return <InfoComponent />;
      default:
        return <TipoMusicaComponent />;
    }
  };

  return (
    <View className="flex-1 bg-gray-900">
      {/* Header */}
      <View className="bg-gray-800 px-4 py-4 pt-12">
        <Text className="text-white text-2xl font-bold text-center">🎵 Spotify 🎵</Text>
      </View>

      {/* Tabs Internos */}
      <View className="flex-row bg-gray-800 border-b border-gray-700">
        <TabButton
          icon="musical-notes"
          label="Música"
          active={activeInternalTab === 'musica'}
          onPress={() => setActiveInternalTab('musica')}
        />
        <TabButton
          icon="library-outline"
          label="Libreria"
          active={activeInternalTab === 'info'}
          onPress={() => setActiveInternalTab('info')}
        />
      </View>

      {/* Contenido del Tab */}
      <ScrollView className="flex-1 bg-gray-900 px-4 py-4">
        {renderInternalTabContent()}
      </ScrollView>
    </View>
  );
}