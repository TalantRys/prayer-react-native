export type UserType = {
  id: number;
  email: string;
  name: string;
  token: string;
};

export type AuthSignUpDto = {
  email: string;
  name: string;
  password: string;
};
export type AuthSignInDto = Omit<AuthSignUpDto, 'name'>;

export type AuthType = {
  loading: boolean;
  userInfo: UserType | {};
  userToken: string | null;
  error: string | null;
  success: boolean;
};
