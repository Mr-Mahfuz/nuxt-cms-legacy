<script setup lang="ts">
import { computed } from 'vue'
import type { PageBlock } from '../types'

const props = defineProps<{
    block: PageBlock
}>()

function getGradient(theme: string) {
    switch (theme) {
        case 'blue': return 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/20'
        case 'indigo': return 'bg-gradient-to-br from-indigo-600 to-blue-700 shadow-indigo-500/20'
        case 'purple': return 'bg-gradient-to-br from-purple-600 to-indigo-600 shadow-purple-600/20'
        default: return 'bg-gradient-to-br from-blue-500 to-blue-600 shadow-blue-500/20'
    }
}

const defaultServices = [
    { title: 'Custom<br/>Software', link: '/services/custom-software-development', icon: 'code', gradient: 'blue' },
    { title: 'ERP &<br/>Automation', link: '/services/erp-business-automation', icon: 'settings', gradient: 'indigo' },
    { title: 'AI &<br/>Data', link: '/services/ai-data-automation', icon: 'analytics', gradient: 'purple' },
    { title: 'SaaS<br/>Products', link: '/services/saas-product-development', icon: 'cloud', gradient: 'blue' },
    { title: 'Web &<br/>Mobile', link: '/services/web-mobile-applications', icon: 'smartphone', gradient: 'indigo' },
    { title: 'Dedicated<br/>Teams', link: '/services/dedicated-development-teams', icon: 'groups', gradient: 'blue' }
]
const defaultStats = [
    { value: '50+', title: 'Projects Delivered', description: 'Across enterprise and startup clients' },
    { value: '98%', title: 'Client Retention', description: 'Long-term partnerships we value' },
    { value: '15+', title: 'Global Clients', description: 'Trusting our technical expertise' },
    { value: '24/7', title: 'Support & Ops', description: 'Keeping your systems running' }
]

const computedServices = computed(() => (props.block.props?.services && props.block.props?.services.length > 0) ? props.block.props?.services : defaultServices)
const computedStats = computed(() => (props.block.props?.stats && props.block.props?.stats.length > 0) ? props.block.props?.stats : defaultStats)

// Math for dynamic orbital positioning
function calculatePositions(total: number, rx: number, ry: number) {
    const cx = 400;
    const cy = 250;
    const positions = [];
    
    for (let i = 0; i < total; i++) {
        // Start from top (-PI/2) and go clockwise
        const angle = (i / total) * Math.PI * 2 - (Math.PI / 2);
        const x = cx + rx * Math.cos(angle);
        const y = cy + ry * Math.sin(angle);
        
        // Pseudo-random tilt for natural look, alternating
        const rotate = (i % 2 === 0 ? 1 : -1) * ((i * 3) % 8);
        
        // Scale down if there are many items to prevent overlap
        const scale = Math.max(0.6, 1 - Math.max(0, total - 6) * 0.05);
        
        positions.push({
            left: `${(x / 800) * 100}%`,
            top: `${(y / 500) * 100}%`,
            x,
            y,
            transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`
        });
    }
    return positions;
}

const mobilePositions = computed(() => calculatePositions(computedServices.value.length, 340, 180));
const desktopPositions = computed(() => calculatePositions(computedServices.value.length, 420, 200));

</script>

<template>
    <section class="w-full max-w-6xl mx-auto space-y-10 py-6 px-4 md:px-6">

        <!-- Section Header -->
        <div class="text-center max-w-xl mx-auto">
            <h2 class="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-3" v-html="block.props?.title || 'Our services'"></h2>
            <p class="text-gray-500 text-sm md:text-base leading-relaxed" v-html="block.props?.subtitle || 'End-to-end software solutions and expert teams<br class=\'hidden sm:inline\' />to help your business build, automate and scale.'"></p>
        </div>

        <!-- MOBILE: Orbital Services Layout -->
        <div class="md:hidden relative w-full h-[400px] overflow-hidden">
            <div class="relative w-full max-w-[800px] h-[360px] sm:h-[400px] lg:h-[480px] mx-auto flex items-center justify-center">
                <svg class="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 800 500" preserveAspectRatio="none" fill="none">
                    <ellipse cx="400" cy="250" rx="340" ry="180" stroke="#cfc4c5" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.8" />
                    <!-- Dynamic Dots -->
                    <circle v-for="(pos, idx) in mobilePositions" :key="'mdot-'+idx" :cx="pos.x" :cy="pos.y" r="4" fill="#2563EB" />
                </svg>

                <!-- Central Highlight Card -->
                <div class="relative z-10 bg-surface-container-lowest p-5 sm:p-6 rounded-2xl shadow-xl border border-outline-variant text-center w-[190px] sm:w-[220px] max-w-[75%] bg-white">
                    <div class="w-9 h-9 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 bg-black text-white rounded-xl flex items-center justify-center">
                        <span class="material-symbols-outlined text-[18px] sm:text-[20px]">code</span>
                    </div>
                    <h3 class="font-headline-sm text-[14px] sm:text-[16px] text-gray-900 leading-tight mb-1 font-bold">
                        {{ block.props?.centerTitle || 'End-to-end software capabilities' }}
                    </h3>
                    <p class="font-body-md text-[10px] sm:text-xs leading-relaxed text-gray-600 mb-3 sm:mb-4">
                        {{ block.props?.centerSubtitle || 'From idea to scale — engineered for impact, built for tomorrow.' }}
                    </p>
                    <NuxtLink :to="block.props?.centerLink || '#'" class="inline-block bg-black text-white font-label-md text-[10px] sm:text-label-md px-3 sm:px-4 py-2 rounded-full hover:bg-gray-800 transition-all">
                        {{ block.props?.centerLinkLabel || 'Explore all services' }}
                    </NuxtLink>
                </div>

                <!-- Orbital Services Loop -->
                <NuxtLink 
                    v-for="(svc, index) in computedServices" 
                    :key="'mob-' + index"
                    :to="svc.link || '#'" 
                    class="absolute z-10 origin-center transition-all duration-300"
                    :style="{ left: mobilePositions[index].left, top: mobilePositions[index].top, transform: mobilePositions[index].transform }"
                >
                    <div :class="[
                        'text-white p-2 sm:p-3 rounded-xl shadow-lg flex flex-col items-center justify-center w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 text-center',
                        getGradient(svc.gradient)
                    ]">
                        <span class="material-symbols-outlined text-[20px] sm:text-[24px] mb-0.5">{{ svc.icon }}</span>
                        <span class="text-[8px] sm:text-[10px] font-bold leading-tight" v-html="svc.title"></span>
                    </div>
                </NuxtLink>

            </div>
        </div>

        <!-- DESKTOP: Orbital Services Layout Container -->
        <div class="hidden md:relative md:flex w-full max-w-4xl h-[520px] mx-auto items-center justify-center">
            <!-- SVG Orbital Path & Dots -->
            <svg class="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 500" fill="none">
                <ellipse cx="400" cy="250" rx="420" ry="200" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.7" />
                <circle v-for="(pos, idx) in desktopPositions" :key="'ddot-'+idx" :cx="pos.x" :cy="pos.y" r="5" :fill="computedServices[idx].gradient === 'purple' ? '#9333EA' : (computedServices[idx].gradient === 'indigo' ? '#4F46E5' : '#2563EB')" />
            </svg>

            <!-- CENTER HERO CARD -->
            <div class="z-0 bg-white/90 backdrop-blur-xl border border-gray-100 shadow-2xl shadow-gray-200/60 rounded-3xl p-8 max-w-md text-center flex flex-col items-center justify-center space-y-4">
                <div class="grid grid-cols-3 gap-1">
                    <span v-for="i in 6" :key="i" class="w-1.5 h-1.5 bg-black rounded-full"></span>
                </div>
                <h3 class="text-xl md:text-2xl font-bold tracking-tight text-gray-900 leading-snug" v-html="block.props?.desktopCenterTitle || block.props?.centerTitle || 'Everything needed<br />to build, automate and scale.'">
                </h3>
                <p class="text-xs text-gray-500 leading-relaxed max-w-xs" v-html="block.props?.desktopCenterSubtitle || block.props?.centerSubtitle || 'From custom systems and AI to dedicated engineering teams, we turn complex ideas into reliable software and long-term value.'">
                </p>
                <NuxtLink :to="block.props?.centerLink || '#'" class="mt-2 bg-black text-white text-xs font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 hover:bg-gray-800 transition shadow-md">
                    {{ block.props?.centerLinkLabel || 'Explore all services' }}
                    <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
                </NuxtLink>
            </div>

            <!-- SATELLITE CARDS -->
            <NuxtLink 
                v-for="(svc, index) in computedServices" 
                :key="'desk-' + index"
                :to="svc.link || '#'"
                class="absolute z-10 origin-center transition-all duration-300 hover:z-20"
                :style="{ left: desktopPositions[index].left, top: desktopPositions[index].top, transform: desktopPositions[index].transform }"
            >
                <div :class="[
                    'w-36 h-36 text-white rounded-2xl p-4 shadow-lg flex flex-col justify-between hover:scale-105 transition-transform',
                    getGradient(svc.gradient)
                ]">
                    <span class="material-symbols-outlined text-[40px]">{{ svc.icon }}</span>
                    <div>
                        <p class="font-bold text-sm leading-tight" v-html="svc.title"></p>
                    </div>
                    <span class="absolute bottom-2 right-3 text-xs font-bold text-white/30">{{ String(index + 1).padStart(2, '0') }}</span>
                </div>
            </NuxtLink>
        </div>

        <!-- Bottom Metrics & Statistics Bar -->
        <div class="bg-white/80 backdrop-blur-md border border-gray-100 shadow-sm rounded-3xl p-6 md:p-8">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 md:divide-x divide-gray-100">
                <div 
                    v-for="(stat, idx) in computedStats.slice(0, 4)" 
                    :key="'stat-' + idx"
                    :class="[
                        'flex items-center gap-4 md:px-4',
                        idx < 2 ? 'pb-4 md:pb-0 border-b md:border-b-0 border-gray-100' : 'pt-2 md:pt-0'
                    ]"
                >
                    <div>
                        <h4 class="text-2xl font-bold text-slate-900">{{ stat.value }}</h4>
                        <p class="text-sm font-semibold text-gray-800 mt-0.5">{{ stat.title }}</p>
                        <p class="text-xs text-gray-400 leading-tight mt-1">{{ stat.description }}</p>
                    </div>
                </div>
            </div>
        </div>

    </section>
</template>
