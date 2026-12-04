<script setup lang="ts">
defineProps<{
  content: string
}>()
</script>

<template>
  <div class="w-full relative group">
    <!-- Visual cue in the editor that this is a special virtual block -->
    <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
      <span class="material-symbols-outlined text-[10px] align-middle mr-1">markdown</span>
      Page Markdown Content
    </div>
    
    <div v-if="content" class="w-full max-w-4xl mx-auto py-12 px-4">
      <div class="prose prose-slate max-w-none">
        <MDC :value="content" />
      </div>
    </div>
    <div v-else class="w-full max-w-4xl mx-auto py-12 px-4 opacity-50 italic text-center border-2 border-dashed border-gray-200 rounded-lg">
      <p class="text-gray-400">Empty markdown content. Double click to select and edit in the properties panel.</p>
    </div>
  </div>
</template>
