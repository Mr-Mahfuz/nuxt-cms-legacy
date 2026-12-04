<script setup lang="ts">
import { ref, computed } from 'vue'
import type { PageBlock } from '../types'

const props = defineProps<{
    block: PageBlock
}>()

const { data: fetchedProducts } = await useAsyncData('home-products', () => queryCollection('products').all())

const defaultProducts = [
    {
        name: 'Fleet Management',
        tagline: 'Optimize fleet operations with live vehicle tracking, dispatch automation, maintenance planning and route intelligence.',
        image: '/assets/fleet-nIzQaNoJ.jpeg',
        icon: 'local_shipping',
        mockupType: 'desktop',
        features: [
            'End-to-End Trip & Route Management',
            'Trip Status & Dispatch Scheduling',
            'Vehicle & Driver Allocation',
            'Fuel & Fleet Maintenance Logging'
        ],
        path: '/products/fleet-management'
    },
    {
        name: 'Enterprise ERP',
        tagline: 'Centralize finance, procurement, inventory, HR and business workflows through a unified ERP platform built for enterprise-scale operations.',
        image: '/assets/erp-DYi8e--q.jpeg',
        icon: 'domain',
        mockupType: 'mobile',
        features: [
            'Inventory & Supply Chain Management',
            'Core Accounting & Financial Operations',
            'HR, Attendance & Automated Payroll',
            'Enterprise Analytics & Executive Reports'
        ],
        path: '/products/enterprise-erp'
    },
    {
        name: 'POS ERP Suite',
        tagline: 'Streamline multi-store retail with integrated POS, inventory, purchasing, accounting and real-time business insights.',
        image: '/assets/pos-SBHMIMOs.jpeg',
        icon: 'point_of_sale',
        mockupType: 'desktop',
        features: [
            'Multi-Store Retail & POS Terminal',
            'Real-Time Stock & Barcode Tracking',
            'Integrated Purchase & Supplier Management',
            'Sales Insights, Revenue & Ledger Reports'
        ],
        path: '/products/pos-erp'
    }
]

const productsList = computed(() => {
    if (fetchedProducts.value && fetchedProducts.value.length > 0) {
        return fetchedProducts.value.map(p => ({
            name: p.name || p.title || 'Untitled',
            tagline: p.tagline || p.description || '',
            image: p.image || '',
            icon: p.icon || 'inventory_2',
            mockupType: p.mockupType || 'desktop',
            features: p.features || [],
            path: p.path
        }))
    }
    return props.block.props?.products || defaultProducts
})

const sliderRef = ref<HTMLElement | null>(null)
function scrollSlider(direction: 'left' | 'right') {
    if (!sliderRef.value) return
    const scrollAmount = 320
    sliderRef.value.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' })
}
</script>

<template>
    <!-- BEGIN: OUR PRODUCTS -->
    <section class="w-full max-w-6xl mx-auto space-y-10 md:space-y-12 py-6 px-4 md:px-6">

        <!-- Section Header -->
        <div class="relative z-20 text-center">
            <h2 class="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
                {{ block.props?.title || 'Our Products' }}
            </h2>
        </div>

        <!-- PRODUCT SLIDER CONTAINER WITH FLOATING MOBILE BUTTONS -->
        <div class="relative w-full">

            <!-- Left Button (Mobile only) -->
            <button @click="scrollSlider('left')" aria-label="Scroll left"
                class="lg:hidden absolute left-3 top-1/2 -translate-y-1/2 z-30 bg-white/90 backdrop-blur-md text-gray-800 p-2.5 rounded-full shadow-xl border border-gray-200 active:scale-95 flex items-center justify-center">
                <span class="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>

            <!-- Right Button (Mobile only) -->
            <button @click="scrollSlider('right')" aria-label="Scroll right"
                class="lg:hidden absolute right-3 top-1/2 -translate-y-1/2 z-30 bg-white/90 backdrop-blur-md text-gray-800 p-2.5 rounded-full shadow-xl border border-gray-200 active:scale-95 flex items-center justify-center">
                <span class="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>

            <!-- Products Grid -->
            <div ref="sliderRef" class="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 scroll-smooth scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] lg:grid lg:grid-cols-3 lg:overflow-visible lg:mx-0 lg:px-0 lg:pb-0">

                <div v-for="(product, idx) in productsList" :key="idx" class="w-[320px] min-w-[320px] lg:w-auto lg:min-w-0 snap-center bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden">
                    <div>
                        <!-- Upper Graphic Container -->
                        <div class="relative h-56 sm:h-52 overflow-hidden p-5 sm:p-6">
                            <div class="relative z-10 max-w-[55%] sm:max-w-[52%]">
                                <span class="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-700">
                                    {{ block.props?.badge || 'Rigg Product' }}
                                </span>
                                <div class="mt-4 sm:mt-5 w-10 sm:w-12 h-10 sm:h-12 rounded-2xl bg-black flex items-center justify-center text-white shadow-lg shadow-gray-200">
                                    <span class="material-symbols-outlined">{{ product.icon }}</span>
                                </div>
                                <h3 class="mt-4 sm:mt-5 text-lg sm:text-xl font-bold text-slate-900">
                                    {{ product.name }}
                                </h3>
                            </div>

                            <!-- MacBook Container -->
                            <div v-if="product.mockupType !== 'mobile'" class="absolute right-[-180px] sm:right-[-190px] lg:right-[-230px] bottom-0 w-[340px] sm:w-[430px] z-10">
                                <div class="relative w-full">
                                    <!-- MacBook Frame Image -->
                                    <img src="/assets/macbook-BSDNIneA.png" alt="Laptop Preview" class="w-full h-auto relative z-20 pointer-events-none select-none block" />
                                    <!-- Fleet Image fitted inside MacBook Screen -->
                                    <div class="absolute top-[8%] left-[11%] w-[70%] h-[72%] overflow-hidden rounded-[2px] z-10">
                                        <img :src="product.image" :alt="product.name" class="w-full h-full object-cover object-top" />
                                    </div>
                                </div>
                            </div>

                            <!-- Mobile Frame & Screen Container -->
                            <div v-else class="h-[180px] sm:h-[200px] w-[90px] sm:w-[100px] absolute right-[10px] sm:right-[15px] top-[60px] sm:top-[30px] z-10">
                                <div class="relative w-full h-full">
                                    <!-- Mobile Frame PNG Image -->
                                    <img src="/assets/mobile-vkPIdAIH.png" alt="Mobile Preview" class="w-full h-full relative z-20 pointer-events-none select-none block" />
                                    <!-- ERP Image inside Mobile Screen -->
                                    <div class="absolute top-[3%] left-[7%] w-[86%] h-[94%] overflow-hidden rounded-[12px] sm:rounded-[14px] z-10">
                                        <img :src="product.image" :alt="product.name" class="w-full h-full object-cover object-top" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="p-6 pt-2 space-y-4">
                            <p class="text-xs text-gray-600 leading-relaxed min-h-[48px]">
                                {{ product.tagline }}
                            </p>
                            <hr class="border-gray-100" />
                            <ul class="space-y-2 text-xs font-medium text-gray-700">
                                <li v-for="(feature, fIdx) in product.features.slice(0, 4)" :key="fIdx" class="flex items-center gap-2">
                                    <span class="material-symbols-outlined text-[16px]">check_circle</span>
                                    {{ feature }}
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div class="bg-gray-50 border-t border-gray-100 p-4 px-6 flex items-center justify-between mt-auto">
                        <div class="flex items-center gap-2">
                            <span class="w-2 h-2 bg-emerald-500 rounded-full"></span>
                            <span class="text-xs font-semibold text-gray-700">Available</span>
                        </div>
                        <NuxtLink :to="product.path || '#'" class="text-xs font-bold text-black flex items-center gap-1 hover:gap-1.5 transition-all">
                            View product
                            <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </NuxtLink>
                    </div>
                </div>

            </div>
        </div>
    </section>
    <!-- END: OUR PRODUCTS -->
</template>
