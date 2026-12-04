<script setup lang="ts">
import PageRenderer from '~/components/page-builder/PageRenderer.vue'

const { data: page } = await useAsyncData('page-about', () => {
  return queryCollection('pages').path('/about').first()
})
</script>

<template>
  <div v-if="page">
    <PageRenderer :blocks="page.blocks" />
  </div>
  <div v-else class="container mx-auto py-24 text-center">
    <h1 class="text-2xl font-bold">Page not found</h1>
  </div>
</template>
