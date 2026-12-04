<script setup lang="ts">
defineProps<{
  stats: Array<{ value: string; label: string }>
}>()
</script>

<template>
  <section class="max-w-container-max mx-auto px-margin-mobile md:px-gutter mb-24">
    <div class="grid grid-cols-3 md:grid-cols-3 gap-2 sm:gap-4 md:gap-8 py-8 md:py-12 border-y border-outline-variant/30 text-center">
      <div v-for="(stat, idx) in stats" :key="idx">
        <div class="font-display text-[28px] sm:text-[36px] md:text-[48px] text-primary mb-1 md:mb-2">{{ stat.value }}</div>
        <div class="font-label-md text-[10px] sm:text-[12px] md:text-label-md text-on-surface-variant uppercase tracking-wider md:tracking-[0.2em]">{{ stat.label }}</div>
      </div>
    </div>
  </section>
</template>
