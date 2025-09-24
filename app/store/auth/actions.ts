import { createAsyncThunk } from '@reduxjs/toolkit';
import { SlicesName } from '../types';
import { ExecuterAuthenticateInput } from '../../services/auth/authUser';
import type { ThunkAsyncConfig } from '../types';
import { ValidateTokenInput } from '../../services/auth/validateToken';

export type AuthResponse = {
  token: string;
};

const authAction = createAsyncThunk<
  AuthResponse,
  ExecuterAuthenticateInput,
  ThunkAsyncConfig
>(
  `${SlicesName.AUTH}/authAction`,
  async ({ input }, { extra: { authServices } }) => {
    try {
      const response = await authServices.authUser({ input });
      return response;
    } catch (error) {
      return Promise.reject(error);
    }
  },
);

export type ValidateTokenResponse = {
  type: string;
  meta: {
    permissions: string;
  };
};

const validateTokenAction = createAsyncThunk<
  ValidateTokenResponse,
  ValidateTokenInput,
  ThunkAsyncConfig
>(
  `${SlicesName.AUTH}/validateTokenAction`,
  async ({ input }, { extra: { authServices } }) => {
    try {
      const response = await authServices.validateToken({ input });
      return response;
    } catch (error) {
      return Promise.reject(error);
    }
  },
);

const logoutAction = createAsyncThunk<void, void, ThunkAsyncConfig>(
  `${SlicesName.AUTH}/logoutAction`,
  async (_, { extra: { authServices } }) => {
    try {
      await authServices.logout();
      return Promise.resolve();
    } catch (error) {
      return Promise.reject(error);
    }
  },
);

export { authAction, validateTokenAction, logoutAction };
