<script setup lang="ts">
defineProps<{
  title: string
  paragraphs: string[]
  imageSrc: string
  imageAlt?: string
}>()
</script>

<template>
  <section class="max-w-container-max mx-auto px-margin-mobile md:px-gutter mb-24">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
      <div class="w-full max-w-[340px] md:max-w-[420px] mx-auto relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-square shadow-sm border border-outline-variant/20">
        <img :alt="imageAlt || 'Image'" class="w-full h-full object-cover grayscale" :src="imageSrc" />
      </div>
      <div class="space-y-6 md:space-y-8">
        <h2 class="font-headline-lg text-headline-lg text-primary">{{ title }}</h2>
        <div class="space-y-4 md:space-y-6 text-on-surface-variant font-body-lg text-body-lg leading-relaxed">
          <p v-for="(p, idx) in paragraphs" :key="idx">{{ p }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
