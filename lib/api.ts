import type { LoginSchema, SignupSchema, UserSchema } from '~~/shared/schemas/user';

export interface AuthService {
  me(): Promise<UserSchema | null>;
  login(params: LoginSchema): Promise<void>;
  signup(params: SignupSchema): Promise<void>;
  logout(): Promise<void>;
}

export interface DataGateway {
  getAuthService(): AuthService;
}
