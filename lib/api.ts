import type { LoginSchema, SignupSchema, UserSchema } from '~~/shared/schemas/user';
import type { UserStateSchema } from '~~/shared/schemas/user-state';

export interface AuthService {
  me(): Promise<UserSchema | null>;
  login(params: LoginSchema): Promise<void>;
  signup(params: SignupSchema): Promise<void>;
  logout(): Promise<void>;
}

export interface UserService {
  getState(): Promise<UserStateSchema>;
}

export interface DataGateway {
  getAuthService(): AuthService;
  getUserService(): UserService;
}
