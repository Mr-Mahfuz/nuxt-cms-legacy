<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useEditorState } from '~/composables/useEditorState'

const { blocks, device, selectBlock, pageData } = useEditorState()

const containerRef = ref<HTMLElement | null>(null)
const containerWidth = ref(1200)
let observer: ResizeObserver | null = null

onMounted(() => {
  if (containerRef.value) {
    observer = new ResizeObserver((entries) => {
      if (entries[0]) {
        containerWidth.value = entries[0].contentRect.width
      }
    })
    observer.observe(containerRef.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})

const targetWidth = computed(() => {
  if (device.value === 'desktop') return 1440
  if (device.value === 'tablet') return 768
  if (device.value === 'mobile') return 375
  return 1440
})

const scaleFactor = computed(() => {
  // Subtract 64px for the padding (p-8 on both sides)
  const available = containerWidth.value - 64
  return Math.min(1, available / targetWidth.value)
})
</script>

<template>
  <div ref="containerRef" class="w-full min-h-full flex flex-col items-center py-8 pb-32 overflow-hidden" @click="selectBlock(null)">
    <!-- Device Frame -->
    <div 
      class="bg-white shadow-xl min-h-[800px] transition-all duration-300 relative border border-gray-200 shrink-0 mx-auto"
      :style="{ zoom: scaleFactor }"
      :class="{
        'w-[1440px]': device === 'desktop',
        'w-[768px]': device === 'tablet',
        'w-[375px]': device === 'mobile'
      }"
    >
      <div class="h-full min-h-[800px] p-2">
        <PageBuilderEditorNestedDraggable v-model="blocks" />
      </div>

      <div v-if="blocks.length === 0" class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="text-center text-gray-400">
          <span class="material-symbols-outlined text-4xl mb-2">dashboard_customize</span>
          <p>Drag components here or click them in the sidebar.</p>
        </div>
      </div>
    </div>
  </div>
</template>
