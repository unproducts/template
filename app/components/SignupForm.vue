<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { signupSchema } from '~~/shared/schemas/user';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();

const { mutate: signup, isPending: loading, error } = useSignupMutation();

const form = useForm({
  validationSchema: toTypedSchema(signupSchema),
});

const submit = form.handleSubmit(async (values) => {
  signup(values);
});
</script>

<template>
  <div :class="cn('flex flex-col gap-6 w-full max-w-md', props.class)">
    <ShadCard class="overflow-hidden p-0">
      <ShadCardContent class="grid p-0">
        <form class="p-6 md:p-8" @submit.prevent="submit">
          <ShadFieldGroup>
            <div class="flex flex-col items-start gap-2">
              <h1 class="text-2xl font-bold">Sign up</h1>
            </div>
            <ShadFormField v-slot="{ componentField }" name="name">
              <ShadFormItem>
                <ShadFormLabel for="name">Name<span class="text-red-700">*</span></ShadFormLabel>
                <ShadFormControl>
                  <ShadInput id="name" type="text" placeholder="John Doe" required v-bind="componentField" />
                </ShadFormControl>
                <ShadFormMessage />
              </ShadFormItem>
            </ShadFormField>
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
            <ShadFormField v-slot="{ componentField }" name="passwordConfirm">
              <ShadFormItem>
                <ShadFormLabel for="passwordConfirm">Confirm Password<span class="text-red-700">*</span></ShadFormLabel>
                <ShadFormControl>
                  <ShadInput
                    id="passwordConfirm"
                    type="password"
                    placeholder="********"
                    required
                    v-bind="componentField"
                  />
                </ShadFormControl>
                <ShadFormMessage />
              </ShadFormItem>
            </ShadFormField>
            <ShadField>
              <ShadButton type="submit" :disabled="loading" :loading="loading" @click="submit"> Sign up </ShadButton>
              <ShadFieldError v-if="error" class="text-red-500 text-sm font-normal dark:text-red-900">
                {{ error?.message }}
              </ShadFieldError>
            </ShadField>
            <ShadFieldDescription class="text-center">
              Already have an account?
              <NuxtLink to="/login"> Login </NuxtLink>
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
