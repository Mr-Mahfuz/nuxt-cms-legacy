<script setup lang="ts">
import type { PageBlock } from './types'

defineProps<{
  blocks: PageBlock[]
}>()
</script>

<template>
  <div class="page-renderer">
    <template v-if="blocks && blocks.length > 0">
      <PageBuilderBlockRenderer
        v-for="(block, idx) in blocks"
        :key="idx"
        :block="block"
      />
    </template>
    
    <div v-else class="text-center py-12 text-gray-500">
      No blocks defined for this page.
    </div>
  </div>
</template>
