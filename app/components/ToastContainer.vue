<script setup lang="ts">
import { useToast } from '~/composables/useToast'

const { toasts, removeToast } = useToast()
</script>

<template>
  <div class="fixed bottom-4 right-4 z-[9999] flex flex-col gap-3 pointer-events-none">
    <TransitionGroup name="toast">
      <div 
        v-for="toast in toasts" 
        :key="toast.id"
        class="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg text-sm font-medium border"
        :class="{
          'bg-white text-green-700 border-green-200': toast.type === 'success',
          'bg-white text-red-700 border-red-200': toast.type === 'error',
          'bg-white text-blue-700 border-blue-200': toast.type === 'info',
          'bg-white text-yellow-700 border-yellow-200': toast.type === 'warning'
        }"
      >
        <span class="material-symbols-outlined text-lg" v-if="toast.type === 'success'">check_circle</span>
        <span class="material-symbols-outlined text-lg" v-else-if="toast.type === 'error'">error</span>
        <span class="material-symbols-outlined text-lg" v-else-if="toast.type === 'info'">info</span>
        <span class="material-symbols-outlined text-lg" v-else-if="toast.type === 'warning'">warning</span>
        
        <p class="flex-1 text-gray-800">{{ toast.message }}</p>
        
        <button @click="removeToast(toast.id)" class="text-gray-400 hover:text-gray-600 transition-colors">
          <span class="material-symbols-outlined text-base">close</span>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from {
  opacity: 0;
  transform: translateX(30px);
}
.toast-leave-to {
  opacity: 0;
  transform: translateX(30px) scale(0.9);
}
</style>
