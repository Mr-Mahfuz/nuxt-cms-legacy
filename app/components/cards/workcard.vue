<script setup lang="ts">
defineProps<{
  work: {
    title: string
    client: string
    year: number
    category: string
    path: string
  }
}>()
</script>

<template>
  <article class="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full">
    <div class="p-6 flex flex-col flex-grow">
      <div class="flex items-center justify-between mb-3">
        <span class="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full uppercase tracking-wider">{{ work.category || 'Work' }}</span>
        <span class="text-sm text-gray-500 font-medium">{{ work.year }}</span>
      </div>
      
      <h2 class="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">{{ work.title }}</h2>
      <p class="text-sm text-gray-600 mb-6 font-medium">{{ work.client }}</p>
      
      <div class="mt-auto pt-4 border-t border-gray-100">
        <NuxtLink :to="work.path" class="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800">
          View Project 
          <svg class="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </NuxtLink>
      </div>
    </div>
  </article>
</template>