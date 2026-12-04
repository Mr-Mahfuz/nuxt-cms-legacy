<script setup lang="ts">
import { useEditorState } from '~/composables/useEditorState'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useToast } from '~/composables/useToast'

const { isDirty, device, blocks, undo, redo, canUndo, canRedo } = useEditorState()

const route = useRoute()
const isSaving = ref(false)
const toast = useToast()

async function save() {
  if (!blocks.value || blocks.value.length === 0) return
  isSaving.value = true
  try {
    const response = await $fetch('/api/admin/content/save', {
      method: 'POST',
      body: {
        path: route.path.replace('/admin', ''),
        pageContent: {
          blocks: blocks.value
        }
      }
    })
    
    if (response.success) {
      isDirty.value = false
      toast.success('Page saved successfully!')
    } else {
      toast.error('Error saving page: ' + response.error)
    }
  } catch (error: any) {
    console.error(error)
    toast.error('Failed to save page: ' + error.message)
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <div class="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0">
    <div class="flex items-center gap-4">
      <NuxtLink to="/admin" class="text-gray-500 hover:text-black">
        <span class="material-symbols-outlined">arrow_back</span>
      </NuxtLink>
      <h1 class="text-sm font-bold text-gray-800">Visual Page Builder</h1>
      <span v-if="isDirty" class="text-xs text-orange-500 font-medium bg-orange-50 px-2 py-0.5 rounded-full">Unsaved changes</span>
    </div>

    <div class="flex items-center gap-4">
      <!-- Undo / Redo -->
      <div class="flex bg-gray-100 p-1 rounded-lg">
        <button 
          @click="undo" 
          :disabled="!canUndo"
          :class="['p-1.5 rounded text-sm flex items-center justify-center transition-colors', canUndo ? 'text-gray-700 hover:text-black hover:bg-white' : 'text-gray-300 cursor-not-allowed']"
          title="Undo"
        >
          <span class="material-symbols-outlined text-lg">undo</span>
        </button>
        <button 
          @click="redo" 
          :disabled="!canRedo"
          :class="['p-1.5 rounded text-sm flex items-center justify-center transition-colors', canRedo ? 'text-gray-700 hover:text-black hover:bg-white' : 'text-gray-300 cursor-not-allowed']"
          title="Redo"
        >
          <span class="material-symbols-outlined text-lg">redo</span>
        </button>
      </div>

      <!-- Device Toggles -->
      <div class="flex bg-gray-100 p-1 rounded-lg">
        <button 
          @click="device = 'desktop'" 
          :class="['p-1.5 rounded text-sm flex items-center justify-center transition-colors', device === 'desktop' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black']"
        >
          <span class="material-symbols-outlined text-lg">desktop_mac</span>
        </button>
        <button 
          @click="device = 'tablet'" 
          :class="['p-1.5 rounded text-sm flex items-center justify-center transition-colors', device === 'tablet' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black']"
        >
          <span class="material-symbols-outlined text-lg">tablet_mac</span>
        </button>
        <button 
          @click="device = 'mobile'" 
          :class="['p-1.5 rounded text-sm flex items-center justify-center transition-colors', device === 'mobile' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black']"
        >
          <span class="material-symbols-outlined text-lg">smartphone</span>
        </button>
      </div>
    </div>

    <div class="flex items-center gap-3">
      <button class="text-sm text-gray-600 font-medium hover:text-black transition-colors px-3 py-1.5">
        Preview
      </button>
      <button 
        @click="save"
        class="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors flex items-center gap-1"
      >
        <span class="material-symbols-outlined text-sm">save</span>
        Save
      </button>
    </div>
  </div>
</template>
