<template>
  <div class="flex items-center gap-3 select-none">
    <div :class="[sizeClasses.mark, 'relative flex items-center justify-center shrink-0']">
      <!-- Outer crescent swoosh inspired by Zentax brand mark -->
      <svg class="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Golden arc on bottom-right -->
        <circle cx="50" cy="50" r="44" stroke="#F59E0B" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="140 200" transform="rotate(35 50 50)" />
        <!-- Dark Navy arc on top-left -->
        <circle cx="50" cy="50" r="44" stroke="#0E2042" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="140 200" transform="rotate(215 50 50)" />
        <!-- Outer layered diamond -->
        <rect x="25" y="25" width="50" height="50" rx="4" transform="rotate(45 50 50)" fill="#0E2042" />
        <!-- Middle diamond cutout -->
        <rect x="33" y="33" width="34" height="34" rx="2" transform="rotate(45 50 50)" fill="#FFFFFF" />
        <!-- Inner solid diamond -->
        <rect x="40" y="40" width="20" height="20" rx="1.5" transform="rotate(45 50 50)" fill="#0E2042" />
      </svg>
    </div>
    <div v-if="showText" class="flex flex-col text-left">
      <span :class="[sizeClasses.title, 'font-extrabold tracking-tight text-slate-900 leading-none']">
        ZENTAX <span class="text-amber-500">INDONESIA</span>
      </span>
      <span :class="[sizeClasses.sub, 'font-semibold tracking-wider text-slate-500 uppercase mt-0.5']">
        Gen Z Tax Consulting
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg' | 'xl';
    showText?: boolean;
    light?: boolean;
  }>(),
  {
    size: 'md',
    showText: true,
    light: false
  }
);

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return { mark: 'w-7 h-7', title: 'text-sm', sub: 'text-[9px]' };
    case 'lg':
      return { mark: 'w-14 h-14', title: 'text-xl', sub: 'text-xs' };
    case 'xl':
      return { mark: 'w-20 h-20', title: 'text-2xl', sub: 'text-sm' };
    default:
      return { mark: 'w-10 h-10', title: 'text-base', sub: 'text-[10px]' };
  }
});
</script>
