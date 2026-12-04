<script setup lang="ts">
import type { PageBlock } from '../types'

defineProps<{
    block: PageBlock
}>()
</script>

<template>
    <!-- BEGIN: Final CTA Section -->
    <section class="py-16 md:py-24 bg-white overflow-hidden relative z-20 rounded-b-[35px]" data-purpose="final-cta">

        <div class="container mx-auto px-4 sm:px-6">
            <div class="text-center max-w-4xl mx-auto mb-10 md:mb-16">
                <h2 class="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-black mb-6 md:mb-8">
                    {{ block.props?.title || 'Ready to solve the problem your current software keeps avoiding?' }}
                </h2>
                <p class="text-base md:text-xl text-gray-500 mb-8 md:mb-12 max-w-2xl mx-auto px-2">
                    {{ block.props?.description || 'Partner with Rigg Technologies to design, build and improve software that moves your business forward.' }}
                </p>
                <div class="flex items-center justify-center gap-2.5 sm:gap-4 mb-12 md:mb-24 px-2">

                    <!-- Button 1 -->
                    <NuxtLink :to="block.props?.primaryButtonPath || '/case-studies'"
                        class="flex-1 sm:flex-none w-full sm:w-auto px-4 sm:px-6 py-3 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-all shadow-lg active:scale-95 text-center text-xs sm:text-sm">
                        {{ block.props?.primaryButtonText || 'View our work' }}
                    </NuxtLink>

                    <!-- Button 2 -->
                    <NuxtLink :to="block.props?.secondaryButtonPath || '/contact'"
                        class="flex-1 sm:flex-none w-full sm:w-auto px-4 sm:px-6 py-3 bg-white border border-gray-200 text-black rounded-full font-bold hover:bg-gray-50 transition-all flex items-center justify-center group text-xs sm:text-sm">
                        {{ block.props?.secondaryButtonText || 'Start a project' }}
                        <span class="material-symbols-outlined ml-1.5 sm:ml-2 text-base sm:text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </NuxtLink>

                </div>
            </div>

            <!-- moving icons -->

            <!-- <div class="relative overflow-hidden w-screen left-1/2 -translate-x-1/2">

                <div class="mb-6 overflow-hidden">

                    <div class="flex w-max gap-5 animate-scroll">


                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/figma" />
                            <span class="font-semibold">Figma</span>
                        </div>

                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/notion" />
                            <span class="font-semibold">Notion</span>
                        </div>

                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/slack" />
                            <span class="font-semibold">Slack</span>
                        </div>

                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/spotify" />
                            <span class="font-semibold">Spotify</span>
                        </div>

                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/airbnb" />
                            <span class="font-semibold">Airbnb</span>
                        </div>

                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/whatsapp" />
                            <span class="font-semibold">WhatsApp</span>
                        </div>

                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/discord" />
                            <span class="font-semibold">Discord</span>
                        </div>

                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/canva" />
                            <span class="font-semibold">Canva</span>
                        </div>


                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/figma" />
                            <span class="font-semibold">Figma</span>
                        </div>

                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/notion" />
                            <span class="font-semibold">Notion</span>
                        </div>

                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/slack" />
                            <span class="font-semibold">Slack</span>
                        </div>

                        <div class="flex items-center gap-3 px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/spotify" />
                            <span class="font-semibold">Spotify</span>
                        </div>

                    </div>

                </div>

                <div class="overflow-hidden">

                    <div class="flex w-max gap-5 animate-scroll-reverse">

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/facebook" />
                            <span class="font-semibold">Facebook</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/instagram" />
                            <span class="font-semibold">Instagram</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/x" />
                            <span class="font-semibold">X</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/github" />
                            <span class="font-semibold">GitHub</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/googlemaps" />
                            <span class="font-semibold">Google Maps</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/netflix" />
                            <span class="font-semibold">Netflix</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/openai" />
                            <span class="font-semibold">ChatGPT</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/youtube" />
                            <span class="font-semibold">YouTube</span>
                        </div>


                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/facebook" />
                            <span class="ml-5font-semibold">Facebook</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/github" />
                            <span class="font-semibold">GitHub</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/googlemaps" />
                            <span class="font-semibold">Google Maps</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/netflix" />
                            <span class="font-semibold">Netflix</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/openai" />
                            <span class="font-semibold">ChatGPT</span>
                        </div>

                        <div class="flex items-center gap-3   px-5 py-3 rounded-full shrink-0">
                            <img class="w-16 h-16 rounded-xl" src="https://cdn.simpleicons.org/youtube" />
                            <span class="ml-5font-semibold">YouTube</span>
                        </div>

                    </div>

                </div>

            </div> -->

        </div>
    </section>

    <!-- BEGIN: Footer Section -->
</template>
