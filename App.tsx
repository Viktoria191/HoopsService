import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { persistor, store } from './app/store';
import { PersistGate } from 'redux-persist/integration/react';
import { AppNavigator } from './app/navigation/AppNavigator';
import { ApolloProvider } from '@apollo/client/react';
import client from './app/services/ApolloManager';

const App = () => {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <PersistGate persistor={persistor}>
          <ApolloProvider client={client}>
            <AppNavigator />
          </ApolloProvider>
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
  );
};

export default App;
