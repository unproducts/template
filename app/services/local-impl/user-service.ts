import type { UserService } from '~~/lib/api';
import type { UserStateSchema } from '~~/shared/schemas/user-state';
import type { LocalDB } from './_db';

export class UserServiceImpl implements UserService {
  constructor(private db: LocalDB) {}

  getState(): Promise<UserStateSchema> {
    const userState = this.db.userStates.value.find((userState) => userState.userId === this.db.currentUser.value?.id);
    if (!userState) {
      throw new Error('User state not found');
    }
    return Promise.resolve(userState);
  }
}
