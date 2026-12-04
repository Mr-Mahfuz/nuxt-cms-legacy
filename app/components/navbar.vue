<script setup lang="ts">
import { ref } from 'vue'
import navData from '../../public/navigation.json'

const isMobileMenuOpen = ref(false)
</script>

<template>
  <header class="fixed top-6 left-0 right-0 z-[100] flex justify-center px-4" data-purpose="main-navigation">
      <nav class="flex items-center justify-between w-full max-w-[730px] bg-gray-100/80 backdrop-blur-md rounded-full px-5 py-2.5 md:px-6 md:py-3 border border-black/5 shadow-sm relative">

          <!-- Mobile Logo -->
          <NuxtLink to="/" class="flex items-center shrink-0 md:hidden">
              <div class="w-16 h-8 overflow-hidden">
                  <img src="/assets/LOGO%20_TEXT-DfdUvyby.png" alt="Rigg Technologies" class="w-full h-full object-contain">
              </div>
          </NuxtLink>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center gap-10 lg:gap-14 w-full">
              <NuxtLink to="/" class="flex items-center shrink-0">
                  <div class="w-20 h-11 overflow-hidden">
                      <img src="/assets/LOGO%20_TEXT-DfdUvyby.png" alt="Rigg Technologies" class="w-full h-full object-contain">
                  </div>
              </NuxtLink>
              <NuxtLink 
                  v-for="link in navData?.links" 
                  :key="link.url"
                  class="text-sm font-medium text-gray-700 hover:text-black transition-colors" 
                  :to="link.url"
              >
                  {{ link.label }}
              </NuxtLink>
              <NuxtLink v-if="navData?.cta" :to="navData.cta.url" class="ml-auto px-4 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-all">
                  {{ navData.cta.label }}
              </NuxtLink>
          </div>

          <!-- Mobile Menu Toggle Button -->
          <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="md:hidden text-gray-700 p-1 flex items-center justify-center rounded-lg hover:bg-black/5 transition" type="button" aria-label="Open navigation menu">
              <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path v-if="!isMobileMenuOpen" d="M4 6h16M4 12h16m-7 6h7" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
                  <path v-else d="M6 18L18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
              </svg>
          </button>

          <!-- Mobile Dropdown Menu -->
          <div v-show="isMobileMenuOpen" class="absolute top-full left-0 right-0 mt-3 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 p-4 flex-col gap-2 z-50 flex md:hidden" role="dialog" aria-label="Navigation menu">
              <NuxtLink 
                  v-for="link in navData?.links" 
                  :key="link.url"
                  class="block px-4 py-3 text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-50 rounded-xl transition-colors" 
                  :to="link.url" 
                  @click="isMobileMenuOpen = false"
              >
                  {{ link.label }}
              </NuxtLink>
              <NuxtLink v-if="navData?.cta" :to="navData.cta.url" class="mt-2 block px-4 py-3 bg-black text-white text-sm font-semibold rounded-xl text-center hover:bg-gray-800 transition-all" @click="isMobileMenuOpen = false">
                  {{ navData.cta.label }}
              </NuxtLink>
          </div>

      </nav>
  </header>
</template>