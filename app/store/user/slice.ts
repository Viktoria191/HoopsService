import { createSlice } from '@reduxjs/toolkit';
import { SlicesName } from '../types';
import { getUserAction } from './actions';
import type { UserState } from './types';

const initialState: UserState = {
  data: null,
  loading: false,
  error: null,
};

const slice = createSlice({
  initialState,
  name: SlicesName.USER,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getUserAction.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserAction.fulfilled, (state, { payload: user }) => {
        state.loading = false;
        state.data = user;
        state.error = null;
      })
      .addCase(getUserAction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки пользователя';
      })
      .addMatcher(
        ({ type }) => /logoutAction/g.test(type),
        state => {
          Object.assign(state, initialState);
        },
      );
  },
});

export const { reducer: userReducer, actions: userActions } = slice;
