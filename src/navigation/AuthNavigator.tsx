import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import { AuthStackParamList } from '../types';
import WelcomeScreen from '../screens/WelcomeScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import OnboardingCompleteScreen from '../screens/OnboardingCompleteScreen';

const AuthStack = createStackNavigator<AuthStackParamList>();

interface AuthNavigatorProps {
  onOnboardingComplete: () => void;
}

export default function AuthNavigator({ onOnboardingComplete }: AuthNavigatorProps) {
  return (
    <AuthStack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#F8FFF8' },
      }}
    >
      <AuthStack.Screen 
        name="Welcome" 
        component={WelcomeScreen} 
      />
      <AuthStack.Screen 
        name="Onboarding" 
        component={OnboardingScreen} 
      />
      <AuthStack.Screen 
        name="OnboardingComplete"
        options={{ gestureEnabled: false }}
      >
        {() => <OnboardingCompleteScreen onComplete={onOnboardingComplete} />}
      </AuthStack.Screen>
    </AuthStack.Navigator>
  );
}
