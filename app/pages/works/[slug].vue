<script setup lang="ts">
const route = useRoute()

const { data: work } = await useAsyncData(
  `work-${route.params.slug}`,
  () =>
    queryCollection('works')
      .path(`/works/${route.params.slug}`)
      .first()
)

if (!work.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Work not found'
  })
}

useSeoMeta({
  title: work.value?.seo?.title || work.value?.title || 'Case Study',
  description: work.value?.seo?.description || work.value?.description || '',
  ogImage: work.value?.seo?.image || work.value?.cover,
  robots: work.value?.seo?.noIndex ? 'noindex, nofollow' : 'index, follow'
})
</script>

<template>
  <div v-if="work" class="pt-24 pb-12">
    <!-- Render page builder blocks -->
    <PageBuilderPageRenderer :blocks="work.blocks || []" />
  </div>
</template>