import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const logout = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem('authToken');
    return Promise.resolve();
  } catch (error) {
    Alert.alert('Ошибка', 'Не удалось выйти из аккаунта');
    return Promise.reject(error);
  }
};

export { logout };
