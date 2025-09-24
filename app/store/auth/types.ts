export type AuthState = {
  token: string;
  loading: boolean;
  isValid: boolean;
  userType: string;
  permissions: string;
};
