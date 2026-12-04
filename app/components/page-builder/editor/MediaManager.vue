<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits(['close', 'select'])

const files = ref<{ name: string, url: string }[]>([])
const isUploading = ref(false)
const fileInputRef = ref<HTMLInputElement | null>(null)

async function fetchMedia() {
  try {
    const res = await $fetch('/api/admin/content/media')
    if (res.success) {
      files.value = res.files || []
    }
  } catch (error) {
    console.error('Failed to fetch media', error)
  }
}

onMounted(() => {
  if (props.isOpen) {
    fetchMedia()
  }
})

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    fetchMedia()
  }
})

function selectFile(url: string) {
  emit('select', url)
  emit('close')
}

function triggerUpload() {
  fileInputRef.value?.click()
}

async function handleFileUpload(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  isUploading.value = true
  try {
    const formData = new FormData()
    formData.append('file', file)

    const res = await $fetch('/api/admin/content/upload', {
      method: 'POST',
      body: formData
    })

    if (res.url) {
      await fetchMedia()
    }
  } catch (e: any) {
    alert('Upload failed: ' + (e.data?.message || e.message))
  } finally {
    isUploading.value = false
    if (fileInputRef.value) fileInputRef.value.value = ''
  }
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" @click="emit('close')">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[80vh] flex flex-col overflow-hidden" @click.stop>
      <!-- Header -->
      <div class="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gray-50">
        <h2 class="text-lg font-bold text-gray-800">Media Library</h2>
        <button @click="emit('close')" class="text-gray-500 hover:text-black w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 transition">
          <span class="material-symbols-outlined">close</span>
        </button>
      </div>
      
      <!-- Toolbar -->
      <div class="px-6 py-3 border-b border-gray-100 flex gap-4">
        <button @click="triggerUpload" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2">
          <span class="material-symbols-outlined text-[18px]">upload</span>
          Upload File
        </button>
        <input type="file" ref="fileInputRef" accept="image/*,video/*" class="hidden" @change="handleFileUpload" />
        <span v-if="isUploading" class="text-sm text-gray-500 flex items-center">Uploading...</span>
      </div>

      <!-- Gallery -->
      <div class="flex-1 overflow-y-auto p-6 bg-gray-50">
        <div v-if="files.length === 0" class="flex flex-col items-center justify-center h-full text-gray-400">
          <span class="material-symbols-outlined text-5xl mb-4 opacity-50">imagesmode</span>
          <p>No media files found.</p>
        </div>
        
        <div class="grid grid-cols-4 gap-4">
          <div 
            v-for="file in files" 
            :key="file.name"
            class="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden cursor-pointer hover:border-blue-500 hover:shadow-md transition group relative aspect-square"
            @click="selectFile(file.url)"
          >
            <img v-if="file.url.match(/\.(jpeg|jpg|gif|png|webp|svg)$/i)" :src="file.url" class="w-full h-full object-cover" />
            <video v-else-if="file.url.match(/\.(mp4|webm)$/i)" :src="file.url" class="w-full h-full object-cover"></video>
            <div v-else class="w-full h-full flex flex-col items-center justify-center bg-gray-100 text-gray-400">
              <span class="material-symbols-outlined text-4xl">draft</span>
            </div>
            
            <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 pt-6 opacity-0 group-hover:opacity-100 transition">
              <p class="text-white text-xs truncate">{{ file.name }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
