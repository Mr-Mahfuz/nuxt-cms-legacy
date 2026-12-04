<script setup lang="ts">
defineProps<{
  content: string
  alignment?: 'left' | 'center' | 'right'
}>()
</script>

<template>
  <section class="w-full max-w-6xl mx-auto py-12 px-4 md:px-6">
    <div :class="[
      'prose prose-slate max-w-none',
      alignment === 'center' ? 'text-center mx-auto' : '',
      alignment === 'right' ? 'text-right ml-auto' : ''
    ]" v-html="content">
    </div>
  </section>
</template>
