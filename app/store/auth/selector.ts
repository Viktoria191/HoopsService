import { useAppSelector } from '../hooks';

const useToken = () => useAppSelector(({ auth: { token } }) => token);

const useIsAuthenticated = () =>
  useAppSelector(({ auth: { token } }) => Boolean(token));

const useAuthLoading = () => useAppSelector(({ auth: { loading } }) => loading);

const useAuthData = () => useAppSelector(({ auth }) => auth);

const useIsAuthReady = () =>
  useAppSelector(({ auth: { token } }) => Boolean(token));

const useIsValid = () => useAppSelector(({ auth: { isValid } }) => isValid);

export {
  useToken,
  useIsAuthenticated,
  useAuthLoading,
  useAuthData,
  useIsAuthReady,
  useIsValid,
};
