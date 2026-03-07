<script setup lang="ts">
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';
import { loginSchema } from '~~/shared/schemas/user';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();

const { mutate: login, isPending: loading, error } = useLoginMutation();

const form = useForm({
  validationSchema: toTypedSchema(loginSchema),
});

const submit = form.handleSubmit(async (values) => {
  login(values);
});
</script>

<template>
  <div :class="cn('flex flex-col gap-6 w-full max-w-md', props.class)">
    <ShadCard class="overflow-hidden p-0">
      <ShadCardContent class="grid p-0">
        <form class="p-6 md:p-8" @submit.prevent="submit">
          <ShadFieldGroup>
            <div class="flex flex-col items-start gap-2">
              <h1 class="text-2xl font-bold">Login</h1>
            </div>
            <ShadFormField v-slot="{ componentField }" name="email">
              <ShadFormItem>
                <ShadFormLabel for="email">Email<span class="text-red-700">*</span></ShadFormLabel>
                <ShadFormControl>
                  <ShadInput id="email" type="email" placeholder="m@example.com" required v-bind="componentField" />
                </ShadFormControl>
                <ShadFormMessage />
              </ShadFormItem>
            </ShadFormField>
            <ShadFormField v-slot="{ componentField }" name="password">
              <ShadFormItem>
                <ShadFormLabel for="password">Password<span class="text-red-700">*</span></ShadFormLabel>
                <ShadFormControl>
                  <ShadInput id="password" type="password" placeholder="********" required v-bind="componentField" />
                </ShadFormControl>
                <ShadFormMessage />
              </ShadFormItem>
            </ShadFormField>
            <ShadField>
              <ShadButton type="submit" :disabled="loading" :loading="loading" @click="submit"> Login </ShadButton>
              <ShadFieldError v-if="error" class="text-red-500 text-sm font-normal dark:text-red-900">
                {{ error?.message }}
              </ShadFieldError>
            </ShadField>
            <ShadFieldDescription class="text-center">
              Don't have an account?
              <NuxtLink to="/signup"> Sign up </NuxtLink>
            </ShadFieldDescription>
          </ShadFieldGroup>
        </form>
      </ShadCardContent>
    </ShadCard>
    <ShadFieldDescription class="px-6 text-center">
      By clicking continue, you agree to our <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
    </ShadFieldDescription>
  </div>
</template>
