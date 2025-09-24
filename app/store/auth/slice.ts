import { createSlice } from '@reduxjs/toolkit';
import { SlicesName } from '../types';
import { authAction, validateTokenAction, logoutAction } from './actions';
import { AuthState } from './types';

const initialState: AuthState = {
  token: '',
  loading: false,
  isValid: false,
  userType: '',
  permissions: '',
};

const slice = createSlice({
  name: SlicesName.AUTH,
  initialState,
  reducers: {
    clearAuthData: state => {
      Object.assign(state, initialState);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(authAction.pending, state => {
        state.loading = true;
      })
      .addCase(authAction.fulfilled, (state, { payload }) => {
        state.token = payload.token;
        state.loading = false;
        state.isValid = true;
      })
      .addCase(authAction.rejected, state => {
        state.token = '';
        state.loading = false;
        state.isValid = false;
      })
      .addCase(validateTokenAction.fulfilled, (state, { payload }) => {
        state.isValid = true;
        state.userType = payload.type;
        state.permissions = payload.meta?.permissions || '';
      })
      .addCase(validateTokenAction.rejected, state => {
        state.isValid = false;
        state.userType = '';
        state.permissions = '';
        state.token = '';
      })
      .addCase(logoutAction.pending, state => {
        state.loading = true;
      })
      .addCase(logoutAction.fulfilled, state => {
        Object.assign(state, initialState);
      })
      .addCase(logoutAction.rejected, state => {
        state.loading = false;
        Object.assign(state, initialState);
      });
  },
});

export const { reducer: authReducer, actions: authActions } = slice;
export const { clearAuthData } = authActions;
