<script setup lang="ts">
import type { LucideIcon } from 'lucide-vue-next';

defineProps<{
  title: string;
  icon: LucideIcon;
}>();
</script>

<template>
  <header class="flex h-8 mt-4 shrink-0 items-center gap-2">
    <div class="flex items-center gap-2 px-4 text-stone-900">
      <ShadSidebarTrigger class="-ml-1" />
      <ShadSeparator orientation="vertical" class="mr-2 h-4" />
      <component :is="icon" />
      <span class="text-xl font-bold">{{ title }}</span>
    </div>
  </header>
  <section class="w-full h-full p-4">
    <slot />
  </section>
</template>
