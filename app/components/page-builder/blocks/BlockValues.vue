<script setup lang="ts">
defineProps<{
  title: string
  subtitle: string
  values: Array<{ title: string; description: string; icon: string }>
}>()
</script>

<template>
  <section class="bg-surface-container-low py-24">
    <div class="max-w-container-max mx-auto px-margin-mobile md:px-gutter text-center mb-16">
      <h2 class="font-headline-lg text-headline-lg text-primary mb-4">{{ title }}</h2>
      <p class="font-body-lg text-body-lg text-on-surface-variant">{{ subtitle }}</p>
    </div>
    <div class="max-w-container-max mx-auto px-margin-mobile md:px-gutter grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div v-for="(value, idx) in values" :key="idx" class="bg-surface-container-lowest p-10 rounded-xl border border-outline-variant/30 shadow-sm hover:shadow-md transition-all group">
        <div class="w-14 h-14 rounded-xl bg-surface-container flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300">
          <span class="material-symbols-outlined !text-3xl" :data-icon="value.icon">{{ value.icon }}</span>
        </div>
        <h3 class="font-headline-md text-headline-md text-primary mb-4">{{ value.title }}</h3>
        <p class="text-on-surface-variant font-body-md text-body-md leading-relaxed">{{ value.description }}</p>
      </div>
    </div>
  </section>
</template>
