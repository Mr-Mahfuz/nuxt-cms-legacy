<script setup lang="ts">
const { data: page } = await useAsyncData('page-home', () => {
    return queryCollection('pages').path('/home').first()
})

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title || 'Home',
  description: page.value?.seo?.description || '',
  ogImage: page.value?.seo?.image,
  robots: page.value?.seo?.noIndex ? 'noindex, nofollow' : 'index, follow'
})
</script>

<template>
  <main>
    <PageBuilderPageRenderer v-if="page" :blocks="page.blocks || []" />
    <div v-else class="min-h-screen flex items-center justify-center">
      <p class="text-gray-500">Home page content not found.</p>
    </div>
  </main>
</template>
