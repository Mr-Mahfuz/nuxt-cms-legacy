<script setup lang="ts">
import { computed } from 'vue'
import { blockRegistry } from '../registry'
import { useEditorState } from '~/composables/useEditorState'

const { addBlock } = useEditorState()

const categories = computed(() => {
  const cats: Record<string, any[]> = {}
  for (const [key, def] of Object.entries(blockRegistry)) {
    if (!cats[def.category]) cats[def.category] = []
    cats[def.category].push({ id: key, ...def })
  }
  return cats
})

function handleAddBlock(type: string, defaultProps: any) {
  addBlock(type, defaultProps)
}
</script>

<template>
  <div class="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0 h-full">
    <div class="p-4 border-b border-gray-100">
      <h2 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Components</h2>
      <input 
        type="text" 
        placeholder="Search components..." 
        class="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
      >
    </div>

    <div class="flex-1 overflow-y-auto p-4 space-y-6">
      <div v-for="(components, categoryName) in categories" :key="categoryName">
        <h3 class="text-xs font-semibold text-gray-800 mb-3">{{ categoryName }}</h3>
        <div class="space-y-2">
          <button
            v-for="comp in components"
            :key="comp.id"
            @click="handleAddBlock(comp.id, comp.defaultProps)"
            class="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 text-left transition-all group"
          >
            <div class="w-8 h-8 rounded bg-gray-100 flex items-center justify-center text-gray-500 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors shrink-0">
              <span class="material-symbols-outlined text-sm">{{ comp.icon }}</span>
            </div>
            <div>
              <div class="text-sm font-medium text-gray-700 group-hover:text-black">{{ comp.label }}</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
