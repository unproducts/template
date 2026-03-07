import { useLocalStorage } from '@vueuse/core';
import type { AuthService } from '~~/lib/api';
import type { LoginSchema, SignupSchema, UserSchema } from '~~/shared/schemas/user';
import { objectSerializer } from './_utils';
import type { LocalDB } from './_db';

export class AuthServiceImpl implements AuthService {
  constructor(private db: LocalDB) {}

  me(): Promise<UserSchema | null> {
    const value = this.db.currentUser.value;
    return Promise.resolve(value);
  }

  login(params: LoginSchema): Promise<void> {
    const user = this.db.users.value.find((user) => user.email === params.email);
    if (!user) {
      throw new Error('User not found');
    }
    this.db.currentUser.value = user;
    return Promise.resolve();
  }

  signup(params: SignupSchema): Promise<void> {
    const existingUser = this.db.users.value.find((user) => user.email === params.email);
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
    this.db.users.value.push(user);
    this.db.currentUser.value = user;
    this.db.userStates.value.push({
      userId: user.id,
      isOnboarded: false,
    });
    return Promise.resolve();
  }

  logout(): Promise<void> {
    this.db.currentUser.value = null;
    return Promise.resolve();
  }
}
