import {
  ApolloClient,
  InMemoryCache,
  createHttpLink,
  ApolloLink,
  OperationVariables,
  QueryOptions,
  MutationOptions,
  ApolloQueryResult,
  FetchResult,
} from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { onError } from '@apollo/client/link/error';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'https://api.dev.hoopsservice.ru/graphql/';

const httpLink = createHttpLink({
  uri: API_URL,
});

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) => {
      console.error(
        `GraphQL Error: Message: ${message}, Location: ${JSON.stringify(
          locations,
        )}, Path: ${path}`,
      );
    });
  }

  if (networkError) {
    console.error('Network Error:', networkError);

    if ('statusCode' in networkError && networkError.statusCode === 401) {
      console.log('Unauthorized access - redirect to login');
    }
  }
});

const authLink = setContext(async (_, { headers }) => {
  try {
    const token = await AsyncStorage.getItem('authToken');
    return {
      headers: {
        ...headers,
        authorization: token ? `Bearer ${token}` : '',
      },
    };
  } catch (error) {
    console.error('Error getting auth token:', error);
    return { headers };
  }
});

const timeout = <T>({
  promise,
  ms = 10000,
}: {
  promise: Promise<T>;
  ms?: number;
}): Promise<T> => {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error(`Request timeout after ${ms}ms`));
    }, ms);

    promise
      .then(result => {
        clearTimeout(timeoutId);
        resolve(result);
      })
      .catch(error => {
        clearTimeout(timeoutId);
        reject(error);
      });
  });
};

const client = new ApolloClient({
  link: ApolloLink.from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-first',
      errorPolicy: 'all',
    },
    query: {
      errorPolicy: 'all',
    },
  },
});

const { query: originalQuery, mutate: originalMutate, cache } = client;

const apolloQuery = <
  TData,
  TVariables extends OperationVariables = OperationVariables,
>(
  options: QueryOptions<TVariables, TData>,
): Promise<ApolloQueryResult<TData>> => {
  return timeout({
    promise: originalQuery(options),
    ms: 10000,
  });
};

const apolloMutate = <
  TData,
  TVariables extends OperationVariables = OperationVariables,
>(
  options: MutationOptions<TData, TVariables> & {
    multipart?: boolean;
  },
): Promise<FetchResult<TData>> => {
  return timeout({
    promise: originalMutate(options),
    ms: options.multipart ? 85000 : 10000,
  });
};

export default client;
export { cache, apolloMutate as mutate, apolloQuery as query };
