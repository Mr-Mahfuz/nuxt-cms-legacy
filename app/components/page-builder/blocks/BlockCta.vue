<script setup lang="ts">
defineProps<{
  title: string
  subtitle: string
  primaryButton: { text: string; url: string }
  secondaryButton: { text: string; url: string }
}>()
</script>

<template>
  <section class="py-24 bg-white overflow-hidden relative z-20 rounded-b-[35px]" data-purpose="final-cta">
    <div class="container mx-auto px-4">
      <div class="text-center max-w-4xl mx-auto mb-16">
        <h2 class="text-5xl md:text-6xl font-extrabold tracking-tight text-black mb-8">{{ title }}</h2>
        <p class="text-lg md:text-xl text-gray-500 mb-12 max-w-2xl mx-auto">{{ subtitle }}</p>
        <div class="flex flex-row items-center justify-center gap-2 mb-24">
          <NuxtLink :to="primaryButton.url" class="w-auto">
            <button class="px-4 py-2 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-95 text-sm sm:text-base">
              {{ primaryButton.text }}
            </button>
          </NuxtLink>
          <NuxtLink :to="secondaryButton.url" class="w-auto">
            <button class="px-4 py-2 bg-white border border-gray-200 text-black rounded-full font-bold hover:bg-gray-50 transition-all flex items-center justify-center group text-sm sm:text-base">
              {{ secondaryButton.text }}
              <span class="material-symbols-outlined ml-1 text-sm sm:text-base group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
