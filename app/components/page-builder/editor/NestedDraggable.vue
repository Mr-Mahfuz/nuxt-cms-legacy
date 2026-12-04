<script setup lang="ts">
import draggable from 'vuedraggable'
import { computed } from 'vue'
import { useEditorState } from '~/composables/useEditorState'
import type { PageBlock } from '../types'

const props = defineProps<{
  modelValue: PageBlock[]
}>()

const emit = defineEmits(['update:modelValue'])

const blocks = computed({
  get: () => props.modelValue || [],
  set: (val) => emit('update:modelValue', val)
})

const { selectedBlockId, selectBlock, removeBlock, duplicateBlock } = useEditorState()

function onDragChange(event: any) {
  // Handled by v-model
}

function handleBlockClick(id: string, event: MouseEvent) {
  event.stopPropagation()
  selectBlock(id)
}
</script>

<template>
  <draggable 
    v-model="blocks" 
    group="page-blocks" 
    item-key="id"
    handle=".drag-handle"
    class="min-h-[50px] outline-dashed outline-1 outline-gray-200 empty:bg-gray-50 empty:p-4"
    @change="onDragChange"
  >
    <template #item="{ element, index }">
      <div 
        class="relative group"
        :class="{ 'ring-2 ring-blue-500 z-10': selectedBlockId === element.id }"
        @click="handleBlockClick(element.id!, $event)"
      >
        <!-- Overlay controls -->
        <div 
          class="absolute -top-3 -right-3 z-50 flex items-center bg-gray-900 text-white rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
          :class="{ 'opacity-100': selectedBlockId === element.id }"
        >
          <button class="drag-handle p-1.5 hover:bg-gray-700 rounded-l-lg cursor-move flex items-center" title="Drag to move">
            <span class="material-symbols-outlined text-[16px]">drag_indicator</span>
          </button>
          <div class="w-px h-4 bg-gray-700"></div>
          <button @click.stop="duplicateBlock(element.id!)" class="p-1.5 hover:bg-gray-700 flex items-center" title="Duplicate">
            <span class="material-symbols-outlined text-[16px]">content_copy</span>
          </button>
          <div class="w-px h-4 bg-gray-700"></div>
          <button @click.stop="removeBlock(element.id!)" class="p-1.5 hover:bg-red-600 hover:text-white rounded-r-lg flex items-center text-gray-300" title="Delete">
            <span class="material-symbols-outlined text-[16px]">delete</span>
          </button>
        </div>

        <div class="block-content pointer-events-none" :class="{ 'opacity-90': selectedBlockId !== element.id && selectedBlockId }">
          <GlobalBlockRenderer :block="element" :isEditor="true" />
        </div>
      </div>
    </template>
  </draggable>
</template>

<style scoped>
.empty\:bg-gray-50:empty::before {
  content: 'Drop blocks here';
  color: #9ca3af;
  font-size: 0.875rem;
  display: block;
  text-align: center;
}
</style>
