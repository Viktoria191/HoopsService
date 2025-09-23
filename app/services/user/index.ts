import { getUser } from './getUser';

class UserServices {
  getUser = () => getUser();
}

const userServices = new UserServices();

export { userServices };
