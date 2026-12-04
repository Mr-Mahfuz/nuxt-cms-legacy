<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  badge?: string
  features: Array<{
    icon: string
    title: string
    description: string
  }>
}>()
</script>

<template>
  <section class="relative overflow-hidden bg-white py-24 md:py-32">
    <div class="mx-auto max-w-[1200px] px-4 md:px-6">
      
      <div class="grid items-stretch gap-6 lg:grid-cols-1">
        <div class="flex flex-col rounded-[28px] bg-gray-50/80 p-7 md:p-10 border border-gray-100">
          <div class="mb-10">
            <span v-if="badge" class="inline-flex items-center gap-2 rounded-full border border-gray-200/60 bg-white px-3 py-2 text-xs font-semibold text-gray-700">
              <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
              {{ badge }}
            </span>
            <h3 class="mt-7 max-w-xl text-3xl font-bold tracking-[-0.035em] text-gray-900 md:text-4xl">
              {{ title }}
            </h3>
            <p v-if="subtitle" class="mt-5 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
              {{ subtitle }}
            </p>
          </div>

          <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div v-for="(feature, idx) in features" :key="idx" class="rounded-2xl border border-gray-200/50 bg-white p-5">
              <span class="material-symbols-outlined mb-4 text-[24px] text-gray-700">{{ feature.icon }}</span>
              <h4 class="text-sm font-bold text-gray-900">{{ feature.title }}</h4>
              <p class="mt-2 text-xs leading-5 text-gray-500">{{ feature.description }}</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
