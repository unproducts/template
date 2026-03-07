import { queryOptions } from '@tanstack/vue-query';
import { loginSchema, signupSchema, type LoginSchema, type SignupSchema } from '~~/shared/schemas/user';

export const getMeQueryOptions = () =>
  queryOptions({
    queryKey: ['me'],
    queryFn: async () => {
      const dataGateway = await useDataGateway();
      return dataGateway.getAuthService().me();
    },
    staleTime: DEFAULT_STALE_TIME,
  });

export const useLoginMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (rawParams: LoginSchema) => {
      const params = loginSchema.parse(rawParams);
      const dataGateway = await useDataGateway();
      return dataGateway.getAuthService().login(params);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
      navigateTo('/');
    },
    onError: (error) => {
      console.error('Error logging in', error);
    },
  });
};

export const useSignupMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (rawParams: SignupSchema) => {
      const params = signupSchema.parse(rawParams);
      const dataGateway = await useDataGateway();
      return dataGateway.getAuthService().signup(params);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
      navigateTo('/');
    },
    onError: (error) => {
      console.error('Error signing up', error);
    },
  });
};

export const useLogoutMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const dataGateway = await useDataGateway();
      return dataGateway.getAuthService().logout();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['me'] });
      navigateTo('/login');
    },
    onError: (error) => {
      console.error('Error logging out', error);
    },
  });
};
