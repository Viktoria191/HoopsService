import {
  combineReducers,
  configureStore,
  UnknownAction,
} from '@reduxjs/toolkit';
import { persistStore } from 'redux-persist';
import persistReducer from 'redux-persist/es/persistReducer';
import { Dependencies, Middlewares, Reducers, RootState } from './types';
import { authServices } from '../services/auth';
import { authReducer } from './auth/slice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { userServices } from '../services/user';
import { userReducer } from './user/slice';

const devTools = __DEV__;

const dependencies: Dependencies = { authServices, userServices };

const reducers: Reducers = {
  auth: authReducer,
  user: userReducer,
};

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth'],
};

const rootReducer = combineReducers(reducers);

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore<RootState, UnknownAction, Middlewares>({
  reducer: persistedReducer,
  devTools,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      thunk: {
        extraArgument: dependencies,
      },
    }) as unknown as Middlewares,
});

const persistor = persistStore(store);

export { persistor, store };
