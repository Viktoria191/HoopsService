import { executerAuthenticate, ExecuterAuthenticateInput } from './authUser';
import { logout } from './logout';
import { validateToken, ValidateTokenInput } from './validateToken';

class AuthServices {
  authUser = (variables: ExecuterAuthenticateInput) =>
    executerAuthenticate(variables);
  validateToken = (variables: ValidateTokenInput) => validateToken(variables);
  logout = () => logout();
}

const authServices = new AuthServices();

export { authServices };
