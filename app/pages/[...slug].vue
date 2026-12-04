<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const slug = computed(() => {
    const s = route.params.slug
    return Array.isArray(s) ? s.join('/') : s
})

const { data: page } = await useAsyncData(`page-${slug.value}`, () => {
    const parts = slug.value.split('/')
    let collection = 'pages'
    if (['works', 'clients', 'products', 'posts'].includes(parts[0])) {
        collection = parts[0]
    }
    
    return queryCollection(collection as any).path(`/${slug.value}`).first()
})

if (!page.value) {
    throw createError({ statusCode: 404, statusMessage: 'Page Not Found' })
}

useSeoMeta({
  title: page.value?.seo?.title || page.value?.title || 'Page',
  description: page.value?.seo?.description || '',
  ogImage: page.value?.seo?.image,
  robots: page.value?.seo?.noIndex ? 'noindex, nofollow' : 'index, follow'
})
</script>

<template>
    <main class="pt-24 pb-12">
        <!-- Render page builder blocks -->
        <PageBuilderPageRenderer :blocks="page?.blocks || []" />
    </main>
</template>
