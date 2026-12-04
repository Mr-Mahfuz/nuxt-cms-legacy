<script setup lang="ts">
import type { PageBlock } from '../types'

defineProps<{
    block: PageBlock
}>()
</script>

<template>
    <section class="mb-stack-lg py-stack-lg" id="solution">
        <div class="mb-stack-lg">
            <h2 class="font-headline-lg text-headline-lg mb-stack-xs">{{ block.props?.title || 'The solution' }}</h2>
            <p class="font-body-lg text-text-muted">
                {{ block.props?.subtitle || 'One connected platform from receipt printing to final reward' }}
            </p>
        </div>

        <!-- Dynamic Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-stack-md">

            <!-- Loop over cards -->
            <NuxtLink 
                v-for="(card, index) in block.props?.cards" 
                :key="index"
                :to="card.link || '#'"
                class="bg-white border border-border-low rounded-xl overflow-hidden card-shadow group flex flex-col hover:border-border transition-colors duration-300 cursor-pointer block"
            >
                <div class="h-48 bg-surface-container-low overflow-hidden relative">
                    <img :alt="card.title"
                        class="w-full h-full object-cover group-hover:scale-105 duration-700"
                        :src="card.image || 'https://via.placeholder.com/600x400'" />
                </div>
                <div class="p-stack-lg flex-1 flex flex-col justify-between">
                    <div>
                        <div
                            class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-stack-sm">
                            <span class="material-symbols-outlined">{{ card.icon || 'star' }}</span>
                        </div>
                        <h4 class="font-headline-md text-headline-md mb-stack-xs">{{ card.title }}</h4>
                        <p class="font-body-md text-body-md text-text-muted">
                            {{ card.description }}
                        </p>
                    </div>
                </div>
            </NuxtLink>

        </div>
    </section>
</template>
