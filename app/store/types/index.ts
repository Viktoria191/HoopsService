import type {
  Dispatch,
  Reducer,
  PayloadAction as ReduxPayloadAction,
  SliceCaseReducers,
  ThunkDispatch,
  ThunkMiddleware,
  Tuple,
  UnknownAction,
} from '@reduxjs/toolkit';
import { authServices } from '../../services/auth';
import { PersistPartial } from 'redux-persist/es/persistReducer';
import { AuthState } from '../auth/types';
import { userServices } from '../../services/user';
import { UserState } from '../user/types';

type PayloadAction<T> = ReduxPayloadAction<T>;

type SliceReducer<T> = SliceCaseReducers<T>;

type Dependencies = {
  authServices: typeof authServices;
  userServices: typeof userServices;
};

type RootState = {
  auth: AuthState;
  user: UserState;
} & PersistPartial;

type AppDispatch = Dispatch &
  ThunkDispatch<RootState, Dependencies, UnknownAction>;

type ThunkAsyncConfig = {
  extra: Dependencies;
  state: RootState;
  dispatch: AppDispatch;
};

type ThunkMiddlewareOptions = {
  thunk: {
    extraArgument: Dependencies;
  };
};

type Middlewares = Tuple<
  ThunkMiddleware<RootState, UnknownAction, ThunkMiddlewareOptions>[]
>;

type MainState = Omit<RootState, '_persist'>;

type Reducers = {
  [K in keyof MainState]: Reducer<MainState[K], UnknownAction>;
};

enum SlicesName {
  AUTH = 'AUTH',
  USER = 'USER',
}

export { SlicesName };

export type {
  AppDispatch,
  Dependencies,
  Middlewares,
  PayloadAction,
  Reducers,
  RootState,
  SliceReducer,
  ThunkAsyncConfig,
  ThunkMiddlewareOptions,
};
