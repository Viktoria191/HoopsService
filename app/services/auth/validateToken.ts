import { query } from '../ApolloManager';
import { VALIDATETOKEN } from './query';

export type ValidateTokenInput = {
  input: {
    token: string;
  };
};

export type ValidateTokenResponse = {
  validateToken: {
    type: string;
    meta: {
      permissions: string;
    };
  };
};

const validateToken = async (variables: ValidateTokenInput) => {
  try {
    const { data } = await query<ValidateTokenResponse, ValidateTokenInput>({
      query: VALIDATETOKEN,
      fetchPolicy: 'no-cache',
      variables,
    });

    if (!data?.validateToken) {
      throw new Error('Token validation failed');
    }

    return data.validateToken;
  } catch (error) {
    return Promise.reject(error);
  }
};

export { validateToken };
