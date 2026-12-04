<script setup lang="ts">
import type { PageBlock } from '../types'

defineProps<{
  block: PageBlock
  title?: string
}>()
</script>

<template>
  <section class="w-full py-16 bg-white border-y border-gray-100">
    <div class="container mx-auto px-4">
      <h2 v-if="title" class="text-3xl font-bold mb-8">{{ title }}</h2>
      
      <!-- The slot is where BlockRenderer or NestedDraggable will be injected -->
      <slot></slot>
      
    </div>
  </section>
</template>
