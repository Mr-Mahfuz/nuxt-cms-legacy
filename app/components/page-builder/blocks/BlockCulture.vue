<script setup lang="ts">
defineProps<{
  label: string
  title: string
  description: string
  tags: Array<{ text: string; icon: string }>
  imageSrc: string
  imageAlt?: string
}>()
</script>

<template>
  <section class="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-24">
    <div class="bg-primary text-on-primary rounded-2xl p-12 md:p-24 flex flex-col md:flex-row items-center gap-16 overflow-hidden relative">
      <div class="z-10 w-full md:w-1/2">
        <div class="font-label-md text-label-md text-on-primary/60 uppercase tracking-widest mb-6">{{ label }}</div>
        <h2 class="font-display text-[48px] mb-8 leading-tight">{{ title }}</h2>
        <p class="font-body-lg text-body-lg text-on-primary/80 leading-relaxed mb-10">{{ description }}</p>
        <div class="flex flex-nowrap items-center gap-2 md:gap-4">
          <div v-for="(tag, idx) in tags" :key="idx" class="flex items-center gap-1.5 md:gap-3 bg-on-primary/10 px-3 py-1.5 md:px-6 md:py-3 rounded-full border border-on-primary/10 shrink-0">
            <span class="material-symbols-outlined text-xs md:text-sm" :data-icon="tag.icon">{{ tag.icon }}</span>
            <span class="font-label-md text-xs md:text-base">{{ tag.text }}</span>
          </div>
        </div>
      </div>
      <div class="w-full md:w-1/2 aspect-video rounded-xl overflow-hidden shadow-2xl z-10 border border-on-primary/10">
        <img :alt="imageAlt || 'Culture image'" class="w-full h-full object-cover grayscale" :src="imageSrc" />
      </div>
      <div class="absolute -right-20 -bottom-20 w-80 h-80 bg-on-primary/5 rounded-full blur-3xl"></div>
    </div>
  </section>
</template>
