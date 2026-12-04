<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  primaryCta?: { text: string; url: string }
  secondaryCta?: { text: string; url: string }
}>()
</script>

<template>
  <main class="relative pt-28 pb-12 md:pt-48 md:pb-24 overflow-hidden z-10">
    <div class="container mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
      <div class="max-w-4xl mx-auto animate-fade-in-up">
        <h1 class="hero-title text-[#141414] font-extrabold text-4xl md:text-6xl" v-html="title.replace(/\n/g, '<br class=\'hidden md:block\'>')"></h1>
        
        <p v-if="subtitle" class="text-base md:text-[20px] leading-[24px] md:leading-[26px] text-[#717171] mb-8 md:mb-10 max-w-2xl mx-auto mt-4 md:mt-6 px-2">
          {{ subtitle }}
        </p>

        <div v-if="primaryCta || secondaryCta" class="flex flex-row items-center justify-center gap-2 sm:gap-3">
          <NuxtLink v-if="primaryCta" :to="primaryCta.url" class="px-3 py-2.5 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-all shadow-lg text-center text-xs sm:text-sm whitespace-nowrap">
            {{ primaryCta.text }}
          </NuxtLink>
          <NuxtLink v-if="secondaryCta" :to="secondaryCta.url" class="px-3 py-2.5 bg-white border border-gray-200 text-black rounded-full font-semibold hover:bg-gray-50 transition-all text-center text-xs sm:text-sm whitespace-nowrap">
            {{ secondaryCta.text }}
          </NuxtLink>
        </div>
      </div>
    </div>
  </main>
</template>
