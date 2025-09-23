import { createAsyncThunk } from '@reduxjs/toolkit';
import { SlicesName } from '../types';
import { ExecuterAuthenticateInput } from '../../services/auth/authUser';
import type { ThunkAsyncConfig } from '../types';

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

export { authAction };
