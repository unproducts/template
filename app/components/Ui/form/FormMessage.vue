<script lang="ts" setup>
import { useFormField } from './useFormField';

const { formMessageId, error } = useFormField();
</script>

<template>
  <p :id="formMessageId" class="text-[0.8rem] font-medium text-red-500 dark:text-red-900">
    {{ error }}
  </p>
</template>
