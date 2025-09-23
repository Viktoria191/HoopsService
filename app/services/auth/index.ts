import { executerAuthenticate, ExecuterAuthenticateInput } from './authUser';

class AuthServices {
  authUser = (variables: ExecuterAuthenticateInput) =>
    executerAuthenticate(variables);
}

const authServices = new AuthServices();

export { authServices };
