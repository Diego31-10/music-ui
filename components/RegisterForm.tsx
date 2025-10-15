import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export default function RegisterForm({ onSwitchToLogin }: RegisterFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert('Por favor completa todos los campos');
      return;
    }
    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('¡Registro exitoso! Ahora inicia sesión');
      onSwitchToLogin();
    }, 800);
  };

  return (
    <View className="w-full max-w-sm">
      <View className="mb-6 items-center">
        <View className="bg-green-500 rounded-full p-4 mb-4">
          <Ionicons name="musical-notes" size={40} color="black" />
        </View>
        <Text className="text-white text-2xl font-bold">Crea tu Cuenta</Text>
      </View>

      <TextInput
        placeholder="Nombre completo"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName}
        className="bg-gray-800 text-white px-4 py-3 rounded-lg mb-4 border border-gray-700"
      />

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
        className="bg-gray-800 text-white px-4 py-3 rounded-lg mb-4 border border-gray-700"
      />

      <TextInput
        placeholder="Confirmar contraseña"
        placeholderTextColor="#888"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        className="bg-gray-800 text-white px-4 py-3 rounded-lg mb-6 border border-gray-700"
      />

      <TouchableOpacity
        onPress={handleRegister}
        disabled={loading}
        className="bg-green-500 py-3 rounded-full mb-4"
      >
        <Text className="text-black font-bold text-center text-lg">
          {loading ? 'Registrando...' : 'Registrarse'}
        </Text>
      </TouchableOpacity>

      <View className="flex-row justify-center items-center">
        <Text className="text-gray-400">¿Ya tienes cuenta? </Text>
        <TouchableOpacity onPress={onSwitchToLogin}>
          <Text className="text-green-500 font-semibold">Inicia Sesión</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}