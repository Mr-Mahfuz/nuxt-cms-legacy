<script setup lang="ts">
import { ref } from 'vue'
import type { PageBlock } from '../types'

const props = defineProps<{
    block: PageBlock
}>()

const { data: fetchedWorks } = await useAsyncData('home-works', () => queryCollection('works').all())

const defaultWorks = [
    {
        title: 'TOM Media Intelligence',
        description: 'AI based media data analytics & insight generation',
        metric: '6-Month Delivery',
        videoSrc: '/assets/videos/tom.mp4',
        path: '/works/tom-case-study',
        mockupType: 'desktop',
        theme: 'purple'
    },
    {
        title: 'REB PBS eAuction',
        description: 'Digitised auctions from bidder registration through payment.',
        metric: '~20% Higher Revenue',
        videoSrc: '/assets/videos/eauction-web.mp4',
        path: '/works/reb-case-study',
        mockupType: 'desktop',
        theme: 'beige'
    }
]

const worksList = computed(() => {
    if (fetchedWorks.value && fetchedWorks.value.length > 0) {
        return fetchedWorks.value.map(w => ({
            title: w.title || w.client || 'Untitled',
            description: w.description || '',
            metric: w.metric || '',
            videoSrc: w.videoSrc || w.cover || '',
            path: w.path,
            mockupType: w.mockupType || 'desktop',
            theme: w.theme || 'purple'
        }))
    }
    // Fallback to block props or defaults if collection is empty
    return props.block.props?.works || defaultWorks
})

function getThemeClasses(theme: string) {
    switch (theme) {
        case 'purple': return 'bg-[#eae3fa] border-purple-200'
        case 'beige': return 'bg-[#ebe3d3] border-[#dcd0ba]'
        case 'gray': return 'bg-[#f2f3f5] border-[#e1e3e8]'
        case 'slate': return 'bg-[#e2e8f0] border-gray-300'
        default: return 'bg-[#eae3fa] border-purple-200'
    }
}

function getRotationClass(index: number) {
    const rotations = ['-rotate-[2deg]', 'rotate-[2deg]', 'rotate-[2deg]', '-rotate-[1deg]']
    return rotations[index % rotations.length]
}

const sliderRef = ref<HTMLElement | null>(null)
function scrollSlider(direction: 'left' | 'right') {
    if (!sliderRef.value) return
    const scrollAmount = 320
    sliderRef.value.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' })
}
</script>

<template>
    <section class="mt-24">
        <!-- Header -->
        <div class="relative z-20 text-center mb-10">
            <h2 class="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto">
                {{ block.props?.title || 'Selected works' }}
            </h2>
        </div>

        <section class="relative overflow-hidden pt-20 pb-20 text-gray-900 bg-[#f8f8f8]">
            <!-- Background Grid -->
            <div class="absolute inset-0 [background-image:linear-gradient(to_right,#a3a3a350_1px,transparent_1px),linear-gradient(to_bottom,#a3a3a350_1px,transparent_1px)] [background-size:40px_40px]"></div>

            <!-- Bottom Fade -->
            <div class="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent via-[#f8f8f8]/60 to-[#f8f8f8] pointer-events-none"></div>

            <!-- SHOWCASE SLIDER CONTAINER -->
            <div class="relative w-full group">
                <!-- NAVIGATION BUTTONS (Visible on hover/mobile) -->
                <button @click="scrollSlider('left')" aria-label="Scroll left" class="absolute left-3 top-1/2 -translate-y-1/2 z-30 bg-white/90 backdrop-blur-md text-gray-800 p-2.5 rounded-full shadow-xl border border-gray-200 active:scale-95 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
                    <span class="material-symbols-outlined text-[20px]">chevron_left</span>
                </button>

                <button @click="scrollSlider('right')" aria-label="Scroll right" class="absolute right-3 top-1/2 -translate-y-1/2 z-30 bg-white/90 backdrop-blur-md text-gray-800 p-2.5 rounded-full shadow-xl border border-gray-200 active:scale-95 flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
                    <span class="material-symbols-outlined text-[20px]">chevron_right</span>
                </button>

                <!-- CARDS TRACK -->
                <div ref="sliderRef" class="relative w-full overflow-x-auto scroll-smooth py-6 select-none cursor-grab active:cursor-grabbing scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" style="-webkit-overflow-scrolling: touch;">
                    <div class="flex items-center min-w-max gap-6 px-8 md:px-16 mx-auto justify-start md:justify-center">
                        <!-- Dynamic Loop -->
                        <NuxtLink v-for="(work, idx) in worksList" :key="idx" :to="work.path || work.link || '#'" class="shrink-0">
                            <!-- Desktop Mockup Card -->
                            <div v-if="work.mockupType !== 'mobile'" :class="['w-80 sm:w-96 rounded-2xl p-4 flex flex-col justify-between text-gray-900 border shadow-xl transition hover:rotate-0 hover:-translate-y-1', getThemeClasses(work.theme), getRotationClass(idx)]">
                                <!-- Screen Mockup -->
                                <div class="bg-white rounded-lg p-2.5 flex flex-col gap-2 border border-slate-200/50">
                                    <div class="flex items-center gap-1">
                                        <span class="w-2 h-2 rounded-full bg-red-500"></span>
                                        <span class="w-2 h-2 rounded-full bg-yellow-500"></span>
                                        <span class="w-2 h-2 rounded-full bg-green-500"></span>
                                    </div>
                                    <div class="w-full aspect-video overflow-hidden rounded bg-gray-100">
                                        <video class="w-full h-full object-cover pointer-events-none" autoplay muted loop playsinline>
                                            <source :src="work.videoSrc" type="video/mp4">
                                        </video>
                                    </div>
                                </div>
                                <div class="flex flex-col text-left mt-3">
                                    <p class="font-bold text-sm leading-tight text-gray-900">{{ work.title }}</p>
                                    <p class="text-xs text-gray-600 leading-tight mt-1 min-h-[30px]">{{ work.description }}</p>
                                    <p class="text-[11px] font-bold text-gray-500 mt-2 uppercase tracking-wider">{{ work.metric }}</p>
                                </div>
                            </div>

                            <!-- Mobile Mockup Card -->
                            <div v-else :class="['w-72 rounded-3xl p-5 flex flex-col justify-between text-gray-900 border shadow-sm transition hover:rotate-0 hover:-translate-y-1', getThemeClasses(work.theme), getRotationClass(idx)]">
                                <!-- Mobile Screen -->
                                <div class="bg-white rounded-2xl w-full aspect-[9/16] overflow-hidden shadow-sm flex flex-col">
                                    <div class="relative z-10 flex items-center justify-between px-4 py-3 bg-white shrink-0">
                                        <div class="flex gap-1">
                                            <span class="w-2 h-2 rounded-full bg-zinc-300"></span>
                                            <span class="w-2 h-2 rounded-full bg-zinc-300"></span>
                                            <span class="w-2 h-2 rounded-full bg-zinc-300"></span>
                                        </div>
                                        <div class="w-16 h-1 bg-zinc-200 rounded-full"></div>
                                    </div>
                                    <div class="relative w-full flex-1 overflow-hidden bg-gray-100">
                                        <video class="absolute inset-0 w-full h-full object-cover pointer-events-none" autoplay muted loop playsinline>
                                            <source :src="work.videoSrc" type="video/mp4">
                                        </video>
                                    </div>
                                </div>
                                <div class="flex flex-col text-left mt-3">
                                    <p class="font-bold text-sm leading-tight text-gray-900">{{ work.title }}</p>
                                    <p class="text-xs text-gray-600 leading-tight mt-1 min-h-[30px]">{{ work.description }}</p>
                                    <p class="text-[11px] font-bold text-gray-500 mt-2 uppercase tracking-wider">{{ work.metric }}</p>
                                </div>
                            </div>
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </section>
    </section>
</template>
