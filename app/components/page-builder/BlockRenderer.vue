<script setup lang="ts">
import { computed } from 'vue'
import { blockRegistry } from './registry'
import type { PageBlock } from './types'

const props = defineProps<{
  block: PageBlock
  isEditor?: boolean
}>()

const resolvedComponent = computed(() => {
  const definition = blockRegistry[props.block.type]
  if (definition) {
    return definition.component
  }
  return null
})

const supportsChildren = computed(() => {
  return blockRegistry[props.block.type]?.supportsChildren === true
})
</script>

<template>
  <component
    v-if="resolvedComponent"
    :is="resolvedComponent"
    :block="block"
    v-bind="block.props"
  >
    <!-- Recursively render children if supported by the component (via slots) -->
    <template v-if="supportsChildren">
      <GlobalNestedDraggable v-if="isEditor" v-model="block.children" />
      <template v-else-if="block.children && block.children.length > 0">
        <GlobalBlockRenderer
          v-for="(child, idx) in block.children"
          :key="idx"
          :block="child"
        />
      </template>
    </template>
  </component>
  
  <div v-else class="p-4 border border-red-500 bg-red-50 text-red-700 rounded-md my-4">
    <p class="font-bold">Unknown page-builder component: {{ block.type }}</p>
    <p class="text-sm">This component is not registered in the page builder registry.</p>
  </div>
</template>
