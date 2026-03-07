<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '~/lib/utils';

const props = defineProps<{
  class?: HTMLAttributes['class'];
}>();
</script>

<template>
  <div :class="cn('flex flex-col gap-6 w-full max-w-md', props.class)">
    <ShadCard class="overflow-hidden p-0">
      <ShadCardContent class="grid p-0">
        <form class="p-6 md:p-8">
          <ShadFieldGroup>
            <div class="flex flex-col items-start gap-2">
              <h1 class="text-2xl font-bold">Sign up</h1>
            </div>
            <ShadField>
              <ShadFieldLabel for="name"> Name </ShadFieldLabel>
              <ShadInput id="name" type="text" placeholder="John Doe" required />
            </ShadField>
            <ShadField>
              <ShadFieldLabel for="email"> Email </ShadFieldLabel>
              <ShadInput id="email" type="email" placeholder="m@example.com" required />
            </ShadField>
            <ShadField>
              <ShadFieldLabel for="password"> Password </ShadFieldLabel>
              <ShadInput id="password" type="password" placeholder="********" required />
            </ShadField>
            <ShadField>
              <ShadFieldLabel for="passwordConfirm"> Confirm Password </ShadFieldLabel>
              <ShadInput id="passwordConfirm" type="password" placeholder="********" required />
            </ShadField>
            <ShadField>
              <ShadButton type="submit"> Sign up </ShadButton>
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
