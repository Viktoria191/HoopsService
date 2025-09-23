import { UserResponse } from '../../store/user/types';
import { query } from '../ApolloManager';
import { USER } from './query';

const getUser = async () => {
  try {
    const { data } = await query<UserResponse>({
      query: USER,
      fetchPolicy: 'no-cache',
    });

    if (!data?.executerMe) {
      throw new Error('Данные пользователя не получены');
    }

    return data.executerMe;
  } catch (error) {
    return Promise.reject(error);
  }
};

export { getUser };
