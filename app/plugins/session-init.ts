import type { UserSchema } from '~~/shared/schemas/user';

export default defineNuxtPlugin(async () => {
  const currentUser = useState<UserSchema | undefined>('currentUser');
  const { data } = useQuery(getMeQueryOptions());
  watch(data, (user) => {
    console.log('user', user);
    currentUser.value = user ?? undefined;
  });
});
