<script setup lang="ts">
import { useRoute } from 'vue-router'
import { onMounted } from 'vue'
import { useEditorState } from '~/composables/useEditorState'

const route = useRoute()
const { setBlocks } = useEditorState()

// Disable the default layout so the builder takes over the full screen
definePageMeta({
  layout: false,
  middleware: 'admin'
})

const { data: result } = await useAsyncData(`admin-pages-${route.params.slug}`, () => {
  return $fetch(`/api/admin/content/load?path=/pages/${route.params.slug}`)
})

onMounted(() => {
  if (result.value && result.value.success) {
    const pageData = result.value.page
    const initialBlocks = result.value.blocks ? JSON.parse(JSON.stringify(result.value.blocks)) : []
    
    // Inject the virtual markdown block at the top if there is raw content
    if (result.value.rawContent) {
      initialBlocks.unshift({
        id: 'virtual-markdown-body',
        type: 'markdownBody',
        props: { content: result.value.rawContent },
        children: []
      })
    }
    
    setBlocks(initialBlocks, pageData)
  }
})
</script>

<template>
  <div v-if="result?.success">
    <PageBuilderEditorBuilder />
  </div>
  <div v-else class="h-screen w-full flex items-center justify-center bg-gray-50 text-gray-500">
    <p>Loading editor or page not found...</p>
  </div>
</template>
