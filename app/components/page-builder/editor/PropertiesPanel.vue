<script setup lang="ts">
import { computed, ref } from 'vue'
import { useEditorState } from '~/composables/useEditorState'
import { blockRegistry } from '../registry'
import MediaManager from './MediaManager.vue'

const { selectedBlock, selectedBlockId, updateBlockProps } = useEditorState()

const blockDefinition = computed(() => {
  if (!selectedBlock.value) return null
  return blockRegistry[selectedBlock.value.type]
})

function updateProp(key: string, value: any) {
  if (!selectedBlock.value) return
  updateBlockProps(selectedBlock.value.id!, { [key]: value })
}

function addListItem(key: string, itemFields: Record<string, any>) {
  if (!selectedBlock.value) return
  const currentList = selectedBlock.value.props?.[key] || []
  const newItem: Record<string, any> = {}
  Object.keys(itemFields).forEach(field => {
    newItem[field] = ''
  })
  updateProp(key, [...currentList, newItem])
}

function removeListItem(key: string, index: number) {
  if (!selectedBlock.value) return
  const currentList = selectedBlock.value.props?.[key] || []
  const newList = [...currentList]
  newList.splice(index, 1)
  updateProp(key, newList)
}

function updateListItem(key: string, index: number, field: string, value: any) {
  if (!selectedBlock.value) return
  const currentList = selectedBlock.value.props?.[key] || []
  const newList = [...currentList]
  newList[index] = { ...newList[index], [field]: value }
  updateProp(key, newList)
}

const isMediaManagerOpen = ref(false)
const mediaTarget = ref<{ key: string, index?: number, itemFieldKey?: string } | null>(null)

function triggerUpload(key: string, index?: number, itemFieldKey?: string) {
  mediaTarget.value = { key, index, itemFieldKey }
  isMediaManagerOpen.value = true
}

function handleMediaSelect(url: string) {
  if (mediaTarget.value) {
    if (mediaTarget.value.index !== undefined && mediaTarget.value.itemFieldKey) {
      updateListItem(mediaTarget.value.key, mediaTarget.value.index, mediaTarget.value.itemFieldKey, url)
    } else {
      updateProp(mediaTarget.value.key, url)
    }
  }
}
</script>

<template>
  <div class="w-80 bg-white border-l border-gray-200 flex flex-col shrink-0 h-full">
    <MediaManager 
      :is-open="isMediaManagerOpen" 
      @close="isMediaManagerOpen = false" 
      @select="handleMediaSelect" 
    />

    <div class="p-4 border-b border-gray-100 flex items-center justify-between">
      <h2 class="text-xs font-bold text-gray-400 uppercase tracking-wider">Properties</h2>
    </div>

    <div v-if="selectedBlock && blockDefinition" class="flex-1 overflow-y-auto p-5">
      <div class="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
        <div class="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined">{{ blockDefinition.icon }}</span>
        </div>
        <div>
          <div class="text-sm font-bold text-gray-800">{{ blockDefinition.label }}</div>
          <div class="text-xs text-gray-500">{{ blockDefinition.category }}</div>
        </div>
      </div>

      <div class="space-y-5">
        <div v-for="(fieldDef, fieldKey) in blockDefinition.editor.fields" :key="fieldKey" class="space-y-1.5">
          <label class="block text-xs font-semibold text-gray-700">{{ fieldDef.label }}</label>
          
          <!-- Text Input -->
          <input 
            v-if="fieldDef.type === 'text'"
            type="text"
            :value="selectedBlock.props?.[fieldKey]"
            @input="updateProp(fieldKey, ($event.target as HTMLInputElement).value)"
            class="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
          />

          <!-- Image/Video Input -->
          <div v-else-if="fieldDef.type === 'image'" class="flex items-center gap-2">
            <input 
              type="text"
              :value="selectedBlock.props?.[fieldKey]"
              @input="updateProp(fieldKey, ($event.target as HTMLInputElement).value)"
              class="flex-1 bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
              placeholder="/uploads/..."
            />
            <button @click="triggerUpload(fieldKey as string)" class="w-9 h-9 shrink-0 bg-blue-50 text-blue-600 rounded-md flex items-center justify-center hover:bg-blue-100 transition shadow-sm border border-blue-100" title="Open Media Library">
              <span class="material-symbols-outlined text-[18px]">perm_media</span>
            </button>
          </div>

          <!-- Textarea Input -->
          <textarea 
            v-else-if="fieldDef.type === 'textarea'"
            :value="selectedBlock.props?.[fieldKey]"
            @input="updateProp(fieldKey, ($event.target as HTMLTextAreaElement).value)"
            rows="3"
            class="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
          ></textarea>

          <!-- Select Input -->
          <select 
            v-else-if="fieldDef.type === 'select'"
            :value="selectedBlock.props?.[fieldKey]"
            @change="updateProp(fieldKey, ($event.target as HTMLSelectElement).value)"
            class="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
          >
            <option v-for="opt in fieldDef.options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
          </select>

          <!-- Number Input -->
          <input 
            v-else-if="fieldDef.type === 'number'"
            type="number"
            :value="selectedBlock.props?.[fieldKey]"
            @input="updateProp(fieldKey, Number(($event.target as HTMLInputElement).value))"
            class="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
          />

          <!-- List/Array Input -->
          <div v-else-if="fieldDef.type === 'list'" class="space-y-3 mt-2 border-l-2 border-blue-200 pl-3">
            <div v-for="(item, index) in (selectedBlock.props?.[fieldKey] || [])" :key="index" class="bg-gray-50 p-3 rounded-md border border-gray-200 relative">
              <button @click="removeListItem(fieldKey, index)" class="absolute top-2 right-2 text-red-500 hover:text-red-700 bg-white rounded-full w-6 h-6 flex items-center justify-center shadow-sm">
                <span class="material-symbols-outlined text-[14px]">close</span>
              </button>
              <div class="text-[10px] font-bold text-gray-400 mb-2 uppercase">Item {{ index + 1 }}</div>
              
              <div class="space-y-2">
                <div v-for="(itemFieldDef, itemFieldKey) in fieldDef.itemFields" :key="itemFieldKey">
                  <label class="block text-[10px] font-semibold text-gray-600 mb-1">{{ itemFieldDef.label }}</label>
                  <input 
                    v-if="itemFieldDef.type === 'text'"
                    type="text"
                    :value="item[itemFieldKey]"
                    @input="updateListItem(fieldKey, index, itemFieldKey, ($event.target as HTMLInputElement).value)"
                    class="w-full bg-white border border-gray-200 rounded-md px-2 py-1.5 text-xs focus:outline-none focus:border-blue-500"
                  />
                  <div v-else-if="itemFieldDef.type === 'image'" class="flex items-center gap-2">
                    <input 
                      type="text"
                      :value="item[itemFieldKey]"
                      @input="updateListItem(fieldKey, index, itemFieldKey, ($event.target as HTMLInputElement).value)"
                      class="flex-1 bg-white border border-gray-200 rounded-md px-2 py-1.5 text-xs focus:outline-none focus:border-blue-500"
                      placeholder="/uploads/..."
                    />
                    <button @click="triggerUpload(fieldKey as string, index, itemFieldKey as string)" class="w-7 h-7 shrink-0 bg-blue-50 text-blue-600 rounded-md flex items-center justify-center hover:bg-blue-100 transition border border-blue-100" title="Open Media Library">
                      <span class="material-symbols-outlined text-[14px]">perm_media</span>
                    </button>
                  </div>
                  <textarea 
                    v-else-if="itemFieldDef.type === 'textarea'"
                    :value="item[itemFieldKey]"
                    @input="updateListItem(fieldKey, index, itemFieldKey, ($event.target as HTMLTextAreaElement).value)"
                    rows="2"
                    class="w-full bg-white border border-gray-200 rounded-md px-2 py-1.5 text-xs focus:outline-none focus:border-blue-500"
                  ></textarea>
                </div>
              </div>
            </div>
            
            <button @click="addListItem(fieldKey, fieldDef.itemFields!)" class="w-full py-2 bg-blue-50 text-blue-600 text-xs font-semibold rounded-md border border-blue-100 hover:bg-blue-100 transition-colors flex items-center justify-center gap-1">
              <span class="material-symbols-outlined text-[14px]">add</span> Add Item
            </button>
          </div>

          <!-- Fallback / Complex Array (JSON representation for now) -->
          <div v-else>
            <textarea
              :value="JSON.stringify(selectedBlock.props?.[fieldKey] || [], null, 2)"
              @input="updateProp(fieldKey, JSON.parse(($event.target as HTMLTextAreaElement).value))"
              rows="5"
              class="w-full font-mono text-xs bg-gray-800 text-green-400 border-none rounded-md px-3 py-2 focus:outline-none"
            ></textarea>
            <div class="text-[10px] text-gray-400 mt-1">Raw JSON editor for complex types</div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="flex-1 flex flex-col items-center justify-center p-6 text-center text-gray-400">
      <span class="material-symbols-outlined text-4xl mb-3 opacity-50">touch_app</span>
      <p class="text-sm">Select a block on the canvas to edit its properties.</p>
      <div class="mt-4 text-xs text-red-400 break-all text-left">
        Debug: <br>
        Block ID: {{ selectedBlockId }}<br>
        Selected Block: {{ selectedBlock?.type || 'null' }}<br>
        Definition: {{ blockDefinition ? 'found' : 'missing' }}
      </div>
    </div>
  </div>
</template>
