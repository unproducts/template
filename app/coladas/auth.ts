import { loginSchema, signupSchema, type LoginSchema, type SignupSchema } from '~~/shared/schemas/user';

export const useLoginMutation = () => {
  return useMutation({
    mutationFn: async (rawParams: LoginSchema) => {
      const params = loginSchema.parse(rawParams);
      const dataGateway = await useDataGateway();
      return dataGateway.getAuthService().login(params);
    },
    onSuccess: async () => {
      await navigateTo('/', { external: true });
    },
    onError: (error) => {
      console.error('Error logging in', error);
    },
  });
};

export const useSignupMutation = () => {
  return useMutation({
    mutationFn: async (rawParams: SignupSchema) => {
      const params = signupSchema.parse(rawParams);
      const dataGateway = await useDataGateway();
      return dataGateway.getAuthService().signup(params);
    },
    onSuccess: async () => {
      await navigateTo('/', { external: true });
    },
    onError: (error) => {
      console.error('Error signing up', error);
    },
  });
};

export const useLogoutMutation = () => {
  return useMutation({
    mutationFn: async () => {
      const dataGateway = await useDataGateway();
      return dataGateway.getAuthService().logout();
    },
    onSuccess: async () => {
      await navigateTo('/login', { external: true });
    },
    onError: (error) => {
      console.error('Error logging out', error);
    },
  });
};
