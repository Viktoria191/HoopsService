import AsyncStorage from '@react-native-async-storage/async-storage';
import { mutate } from '../ApolloManager';
import { AUTH } from './mutation';
import { Alert } from 'react-native';

export type ExecuterAuthenticateInput = {
  input: {
    phonenumber: string;
    password: string;
  };
};

export type ExecuterAuthenticateResponse = {
  executerAuthenticate: {
    token: string;
  };
};

const executerAuthenticate = async (variables: ExecuterAuthenticateInput) => {
  try {
    const { data } = await mutate<
      ExecuterAuthenticateResponse,
      ExecuterAuthenticateInput
    >({
      mutation: AUTH,
      fetchPolicy: 'no-cache',
      variables,
    });

    const { executerAuthenticate } = data || {};

    if (!executerAuthenticate?.token) {
      return Promise.reject(new Error('Authentication failed'));
    }

    await AsyncStorage.setItem('authToken', executerAuthenticate.token);

    return {
      token: executerAuthenticate.token,
    };
  } catch (error) {
    Alert.alert('Ошибка', (error as Error).message);
    return Promise.reject(error);
  }
};

export { executerAuthenticate };
