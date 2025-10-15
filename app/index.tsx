import React, { useState } from 'react';
import { View } from 'react-native';
import LoginForm from '@/components/LoginForm';
import RegisterForm from '@/components/RegisterForm';

export default function LoginRegisterScreen() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <View className="flex-1 bg-black justify-center items-center px-4">
      {showLogin ? (
        <LoginForm onSwitchToRegister={() => setShowLogin(false)} />
      ) : (
        <RegisterForm onSwitchToLogin={() => setShowLogin(true)} />
      )}
    </View>
  );
}