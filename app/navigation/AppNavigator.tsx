import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { RootStackParamList } from './types';
import { AuthScreen } from '../auth/AuthScreen';
import { ProfileScreen } from '../profile/ProfileScreen';
import { useIsValid, useToken } from '../store/auth/selector';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  const token = useToken();
  const isValid = useIsValid();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {token && isValid ? (
          <Stack.Screen name="profile" component={ProfileScreen} />
        ) : (
          <Stack.Screen name="auth" component={AuthScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export { AppNavigator };
