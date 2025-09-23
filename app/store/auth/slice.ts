import { createSlice } from '@reduxjs/toolkit';
import { SlicesName } from '../types';
import { authAction } from './actions';
import { AuthState } from './types';

const initialState: AuthState = {
  token: '',
  loading: false,
};

const slice = createSlice({
  name: SlicesName.AUTH,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(authAction.pending, state => {
        state.loading = true;
      })
      .addCase(authAction.fulfilled, (state, { payload }) => {
        state.token = payload.token;
        state.loading = false;
      })
      .addCase(authAction.rejected, state => {
        state.token = '';
        state.loading = false;
      })
      .addMatcher(
        ({ type }) => /logoutAction\/(fulfilled|rejected)/g.test(type),
        state => {
          Object.assign(state, initialState);
        },
      );
  },
});

export const { reducer: authReducer } = slice;
