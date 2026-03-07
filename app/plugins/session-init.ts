import type { UserSchema } from '~~/shared/schemas/user';
import type { UserStateSchema } from '~~/shared/schemas/user-state';

export default defineNuxtPlugin(async () => {
  try {
    const dataGateway = useDataGateway();
    // Initialize current user
    const currentUser = useState<UserSchema | undefined>('currentUser');
    const _currentUser = await dataGateway.getAuthService().me();
    if (_currentUser) {
      currentUser.value = _currentUser;
    }

    // Initialize current user state if user is authenticated
    const currentUserState = useState<UserStateSchema | undefined>('currentUserState');
    if (currentUser.value) {
      const _currentUserState = await dataGateway.getUserService().getState();
      if (_currentUserState) {
        currentUserState.value = _currentUserState;
      }
    }
    console.log('Session initialized');
  } catch (error) {
    console.error('Error initializing session', error);
  }
});
