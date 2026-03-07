import { useLocalStorage } from '@vueuse/core';
import type { UserSchema } from '~~/shared/schemas/user';
import type { UserStateSchema } from '~~/shared/schemas/user-state';
import { objectSerializer } from './_utils';

export type LocalDB = {
  users: Ref<UserSchema[]>;
  userStates: Ref<UserStateSchema[]>;
  currentUser: Ref<UserSchema | null>;
};

let db: LocalDB;
export const useDB = (): LocalDB => {
  if (!db) {
    db = {
      users: useLocalStorage<UserSchema[]>('app-name__users', []),
      userStates: useLocalStorage<UserStateSchema[]>('app-name__userStates', []),
      currentUser: useLocalStorage<UserSchema | null>('app-name__currentUser', null, {
        serializer: objectSerializer<UserSchema>(),
      }),
    };
  }
  return db;
};
