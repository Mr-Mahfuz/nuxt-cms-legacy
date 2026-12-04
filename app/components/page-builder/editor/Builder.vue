<script setup lang="ts">
import Toolbar from './Toolbar.vue'
import ComponentSidebar from './ComponentSidebar.vue'
import Canvas from './Canvas.vue'
import PropertiesPanel from './PropertiesPanel.vue'
</script>

<template>
  <div class="h-screen w-full flex flex-col bg-gray-50 overflow-hidden font-sans">
    <!-- Top Toolbar -->
    <Toolbar />

    <!-- Main Editor Area -->
    <div class="flex-1 flex overflow-hidden">
      <!-- Left Sidebar: Component Library -->
      <ComponentSidebar />

      <!-- Center: Page Canvas -->
      <div class="flex-1 bg-gray-100 overflow-auto relative">
        <Canvas />
      </div>

      <!-- Right Sidebar: Properties Panel -->
      <PropertiesPanel />
    </div>
  </div>
</template>
