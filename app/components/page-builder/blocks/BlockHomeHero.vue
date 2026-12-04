<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import type { PageBlock } from '../types'

const props = defineProps<{
  block: PageBlock
}>()

const title = computed(() => props.block.props?.title || 'We build software for<br class="hidden md:block">real business problems')
const subtitlePrefix = computed(() => {
  const sub = props.block.props?.subtitle || 'Our services include software'
  const parts = sub.split('software')
  return parts[0] || 'Our services include '
})

const defaultWords = [
    "custom software with a job to do",
    "AI that solves, not just demos",
    "automation for repetitive chaos",
    "ERP without the enterprise headache",
    "SaaS ready for real customers",
    "web and mobile apps that feel right",
    "systems that finally work together",
    "data turned into useful decisions",
    "modernization without starting over",
    "engineering teams that plug in fast"
]
const typewriterWords = computed(() => {
    const raw = props.block.props?.typewriterWords
    if (Array.isArray(raw) && raw.length > 0) {
        return raw.map((item: any) => typeof item === 'string' ? item : item.word).filter(Boolean)
    }
    return defaultWords
})
const currentWord = ref('software')
let typewriterTimeout: any = null

onMounted(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 60;
    const pauseTime = 1800;

    function type() {
        const word = typewriterWords.value[wordIndex];
        
        if (!deleting) {
            currentWord.value = word.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === word.length) {
                deleting = true;
                typewriterTimeout = setTimeout(type, pauseTime);
                return;
            }
        } else {
            currentWord.value = word.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % typewriterWords.value.length;
            }
        }
        
        typewriterTimeout = setTimeout(type, deleting ? deletingSpeed : typingSpeed);
    }
    
    // Start after a brief delay
    typewriterTimeout = setTimeout(() => {
      // Begin deleting the initial "software" word before starting loop
      deleting = true;
      charIndex = 8; // length of 'software'
      type();
    }, 1500);
})

onUnmounted(() => {
  if (typewriterTimeout) clearTimeout(typewriterTimeout)
})

const cta1Label = computed(() => props.block.props?.cta1Label || 'View our work')
const cta1Link = computed(() => props.block.props?.cta1Link || '/case-studies')
const cta2Label = computed(() => props.block.props?.cta2Label || 'Start a project')
const cta2Link = computed(() => props.block.props?.cta2Link || '/contact')
const logos = computed(() => props.block.props?.logos || [])
</script>

<template>
  <main class="relative pt-28 pb-12 md:pt-48 md:pb-24 overflow-hidden z-10">
      <div class="container mx-auto px-4 sm:px-6 flex flex-col items-center text-center">

          <!-- BEGIN: Logo Container -->
          <div class="relative w-32 h-32 md:w-48 md:h-32 mb-4 flex items-center justify-center" data-purpose="animated-icon-stack" id="icon-stack-container">
              <svg id="animated-icon" class="relative z-10 w-16 h-16 md:w-24 md:h-24 text-black" viewBox="0 0 24 24" aria-hidden="true">
                  <path id="animated-icon-path" fill-rule="evenodd" clip-rule="evenodd"></path>
              </svg>
          </div>
          <!-- END: Logo Container -->

          <div class="max-w-4xl mx-auto animate-fade-in-up">
              <h1 class="hero-title text-[#141414]" v-html="title"></h1>
              <p class="text-base md:text-[20px] leading-[24px] md:leading-[26px] text-[#717171] mb-8 md:mb-10 max-w-2xl mx-auto mt-4 md:mt-6 px-2">
                  {{ subtitlePrefix }}
                  <span id="typewriter" class="block md:inline-block mt-1 md:mt-0">
                      {{ currentWord }}
                  </span>
              </p>
              <div class="flex flex-row items-center justify-center gap-2 sm:gap-3">
                  <NuxtLink :to="cta1Link" class="px-3 py-2.5 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-all shadow-lg text-center text-xs sm:text-sm whitespace-nowrap">
                      {{ cta1Label }}
                  </NuxtLink>
                  <NuxtLink :to="cta2Link" class="px-3 py-2.5 bg-white border border-gray-200 text-black rounded-full font-semibold hover:bg-gray-50 transition-all text-center text-xs sm:text-sm whitespace-nowrap">
                      {{ cta2Label }}
                  </NuxtLink>
              </div>
          </div>

          <div class="mt-14 md:mt-20 animate-fade-in-up" style="animation-delay: 0.2s;">
              <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 md:mb-10">
                  Trusted by teams at
              </p>
              <NuxtLink to="/clients" class="group block rounded-2xl transition-all duration-300">
                  <div id="logo-container" class="grid grid-cols-3 place-items-center gap-x-4 md:flex md:flex-wrap md:justify-center md:items-center md:gap-x-14 gap-y-6 md:gap-y-8 transition-all duration-700">
                      <img v-for="(logo, idx) in logos" :key="idx" :src="logo.image" :alt="logo.alt || 'Client Logo'" class="h-6 md:h-8 opacity-40 hover:opacity-100 transition-opacity">
                  </div>
              </NuxtLink>
          </div>

      </div>
  </main>
</template>

<style scoped>
.hero-title {
    font-family: "M Saans 652", sans-serif;
    font-size: clamp(38px, 8vw, 80px);
    font-weight: 652;
    line-height: 1.0;
    letter-spacing: -0.6px;
    font-feature-settings: "blwf" on, "cv03" on, "cv04" on, "cv09" on, "cv11" on;
    text-wrap: balance;
}

.animate-fade-in-up {
    animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    opacity: 0;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

#typewriter {
    position: relative;
    font-weight: 652;
}

#typewriter::after {
    content: "";
    width: 2px;
    height: 0.9em;
    background: #888888;
    display: inline-block;
    margin-left: 4px;
    animation: blink 0.8s infinite;
}

@keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
}
</style>
