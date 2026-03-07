import type { UserSchema } from '~~/shared/schemas/user';

export default defineNuxtRouteMiddleware(() => {
  const currentUser = useState<UserSchema | undefined>('currentUser');
  if (!currentUser.value) {
    return navigateTo('/login');
  }
});
