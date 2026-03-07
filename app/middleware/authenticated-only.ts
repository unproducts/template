import type { UserSchema } from '~~/shared/schemas/user';

export default defineNuxtRouteMiddleware(async () => {
  const currentUser = useState<UserSchema | undefined>('currentUser');
  if (!currentUser.value) {
    return navigateTo('/login');
  }
});
