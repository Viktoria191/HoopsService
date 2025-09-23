import { createAsyncThunk } from '../helpers/createAsyncThunk';
import { SlicesName } from '../types';

const getUserAction = createAsyncThunk(
  `${SlicesName.USER}/getUserAction`,
  async (_, { extra: { userServices } }) => await userServices.getUser(),
);

export { getUserAction };
