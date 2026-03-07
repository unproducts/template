import { useLocalStorage } from '@vueuse/core';
import type { AuthService } from '~~/lib/api';
import type { LoginSchema, SignupSchema, UserSchema } from '~~/shared/schemas/user';

const currentUserSerializer = {
  read: (v: string): UserSchema | null => {
    if (!v) return null;
    try {
      const parsed = JSON.parse(v);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  },
  write: (v: UserSchema | null): string => (v ? JSON.stringify(v) : ''),
};

export class AuthServiceImpl implements AuthService {
  private users: Ref<UserSchema[]>;
  private currentUser: Ref<UserSchema | null>;

  constructor() {
    this.users = useLocalStorage('app-name__users', []);
    this.currentUser = useLocalStorage<UserSchema | null>('app-name__currentUser', null, {
      serializer: currentUserSerializer,
    });
  }

  me(): Promise<UserSchema | null> {
    const value = this.currentUser.value;
    return Promise.resolve(value);
  }

  login(params: LoginSchema): Promise<void> {
    const user = this.users.value.find((user) => user.email === params.email);
    if (!user) {
      throw new Error('User not found');
    }
    this.currentUser.value = user;
    return Promise.resolve();
  }

  signup(params: SignupSchema): Promise<void> {
    const existingUser = this.users.value.find((user) => user.email === params.email);
    if (existingUser) {
      throw new Error('User already exists');
    }
    const user = {
      name: params.name,
      email: params.email,
      password: params.password,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.users.value.push(user);
    this.currentUser.value = user;
    return Promise.resolve();
  }

  logout(): Promise<void> {
    this.currentUser.value = null;
    return Promise.resolve();
  }
}
