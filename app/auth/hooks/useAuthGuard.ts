import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppDispatch } from '../../store/hooks';
import { useIsValid, useToken } from '../../store/auth/selector';
import { validateTokenAction } from '../../store/auth/actions';

export const useAuthGuard = () => {
  const dispatch = useAppDispatch();
  const token = useToken();
  const isValid = useIsValid();

  useEffect(() => {
    const checkTokenValidity = async () => {
      if (token) {
        try {
          await dispatch(
            validateTokenAction({
              input: { token },
            }),
          ).unwrap();
        } catch (error) {
          await AsyncStorage.removeItem('authToken');
          console.error('Token validation failed:', error);
        }
      }
    };

    checkTokenValidity();
  }, [token, dispatch]);

  return { isAuthenticated: !!token && isValid };
};
