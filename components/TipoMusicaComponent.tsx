import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import MusicCard from './MusicCard';

export default function TipoMusicaComponent() {
  const router = useRouter();

  const handlePlayPress = () => {
    router.push('./nowplaying');
  };

  return (
    <View>
      <Text className="text-white text-xl font-bold mb-4">🎸 Géneros Musicales</Text>
      <MusicCard title="Rock" artist="Rock Clásico" icon="megaphone" onPress={handlePlayPress} />
      <MusicCard title="Pop" artist="Pop Moderno" icon="sparkles" onPress={handlePlayPress} />
      <MusicCard title="Hip-Hop" artist="Hip-Hop Urbano" icon="musical-notes" onPress={handlePlayPress} />
      <MusicCard title="Jazz" artist="Jazz Suave" icon="radio" onPress={handlePlayPress} />
      <MusicCard title="Electrónica" artist="Electrónica Experimental" icon="pulse" onPress={handlePlayPress} />
    </View>
  );
}