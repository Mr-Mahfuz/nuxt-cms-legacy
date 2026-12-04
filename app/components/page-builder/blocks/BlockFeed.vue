<script setup lang="ts">
import { ref, computed } from 'vue'
import type { PageBlock } from '../types'

const props = defineProps<{
    block: PageBlock
}>()

const { data: fetchedPosts } = await useAsyncData('home-posts', () => queryCollection('posts').all())

const defaultReels = [
    { title: 'Multi-Agent AI Systems: A Real Case Study', image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&q=80', readTime: '0:45', path: '/knowledge-details' },
    { title: 'Integrating LLMs for Smart Enterprise SaaS', image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&q=80', readTime: '0:35', path: '/knowledge-details' },
    { title: 'How AI Agents Automate Complex Workflows', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80', readTime: '0:52', path: '/knowledge-details' },
    { title: 'Our AI Agent for Real-Time Client Services', image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=500&q=80', readTime: '0:29', path: '/knowledge-details' },
    { title: 'New CRM: Feature Updates Demo', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80', readTime: '0:28', path: '/knowledge-details' }
]

const defaultFeeds = [
    {
        title: 'Scalable Cloud Migration for FinTech',
        description: 'Successfully migrated a legacy financial system to AWS, reducing server costs by 30% and enabling real-time transaction processing for a major FinTech client...',
        author: { name: 'Rigg Technologies', role: '2 hrs ago •', avatar: 'data:image/png;base64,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' },
        path: '/knowledge-details',
        likes: '45',
        comments: '12 comments',
        shares: '8 shares'
    },
    {
        title: 'Revamping E-commerce Mobile Experience',
        description: 'Launched a cross-platform mobile app for a retail brand. Features include AI-powered product recommendations and an optimized one-click checkout process.',
        author: { name: 'Rigg Technologies', role: '1 day ago •', avatar: 'data:image/png;base64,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' },
        path: '/knowledge-details',
        likes: '32',
        comments: '5 comments',
        shares: '3 shares'
    }
]

const defaultArticles = [
    { category: 'AI Agents', title: 'Building Autonomous AI Agents for Enterprise Workflow Automation', date: 'Oct 12, 2025 • 6 min read', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&q=80', path: '/blog-details' },
    { category: 'Architecture', title: 'De-coupling Legacy Systems to Modern Microservices Architecture', date: 'Sep 28, 2025 • 7 min read', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=150&q=80', path: '/blog-details' },
    { category: 'DevOps', title: 'Automating Kubernetes Deployment Pipeline with Ansible & Docker', date: 'Sep 15, 2025 • 5 min read', image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=150&q=80', path: '/blog-details' },
    { category: 'Performance', title: 'High-Performance Database Strategies for Real-Time Apps', date: 'Sep 02, 2025 • 8 min read', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=150&q=80', path: '/blog-details' }
]

const computedReels = computed(() => {
    if (fetchedPosts.value && fetchedPosts.value.length > 0) {
        const items = fetchedPosts.value.filter(p => p.type === 'reel')
        if (items.length > 0) {
            return items.map(p => ({
                title: p.title,
                image: p.image || 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&q=80',
                readTime: p.readTime || '',
                path: p.path
            }))
        }
    }
    return defaultReels
})

const computedFeeds = computed(() => {
    if (fetchedPosts.value && fetchedPosts.value.length > 0) {
        const items = fetchedPosts.value.filter(p => p.type === 'feed')
        if (items.length > 0) {
            return items.map(p => ({
                title: p.title,
                description: p.description || '',
                author: {
                    name: p.author?.name || 'Rigg Technologies',
                    role: p.author?.role || 'Just now',
                    avatar: p.author?.avatar || 'data:image/png;base64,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'
                },
                path: p.path,
                likes: '0',
                comments: '0 comments',
                shares: '0 shares'
            }))
        }
    }
    return defaultFeeds
})

const computedArticles = computed(() => {
    if (fetchedPosts.value && fetchedPosts.value.length > 0) {
        const items = fetchedPosts.value.filter(p => p.type === 'article' || !p.type)
        if (items.length > 0) {
            return items.map(p => ({
                category: p.category || 'Article',
                title: p.title,
                date: (p.date || 'Today') + (p.readTime ? ` • ${p.readTime}` : ''),
                image: p.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&q=80',
                path: p.path
            }))
        }
    }
    return defaultArticles
})

const reelsContainer = ref<HTMLElement | null>(null)
function scrollReels(direction: 'left' | 'right') {
    if (!reelsContainer.value) return
    const amount = 300
    reelsContainer.value.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' })
}
</script>

<template>
    <!-- BEGIN: FEED -->
    <section class="py-16 md:py-24 bg-white relative z-10" data-purpose="insights">
        <div class="container mx-auto px-4 sm:px-6">
            <div class="text-center mb-8 md:mb-12">
                <h2 class="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-4">
                    {{ block.props?.title || 'Ideas, updates & perspectives' }}
                </h2>
            </div>

            <!-- Story Cards Row -->
            <div class="bg-gray-50 rounded-[20px] p-4 sm:p-6 md:p-8 mb-10 md:mb-12 relative overflow-hidden group">
                <!-- Left Scroll Button -->
                <button @click="scrollReels('left')" class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center z-20 hover:bg-gray-100 transition-all opacity-90 hover:opacity-100">
                    <span class="material-symbols-outlined">chevron_left</span>
                </button>

                <!-- Reels Container -->
                <div ref="reelsContainer" class="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden touch-pan-x scroll-smooth">
                    <NuxtLink v-for="(reel, idx) in computedReels" :key="idx" :to="reel.path || '#'">
                        <div class="relative flex-none w-40 h-56 rounded-2xl p-4 flex flex-col justify-between overflow-hidden group/card shadow-sm border border-gray-100 hover:shadow-lg transition-all">
                            <img :src="reel.image" :alt="reel.title" class="absolute inset-0 w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20"></div>

                            <div class="relative z-10 w-10 h-10 bg-black/40 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 p-1.5">
                                <img src="/assets/gg-logo4-BAWCN50b.svg" alt="Company Logo" class="w-full h-full object-contain">
                            </div>

                            <div class="relative z-10 text-white">
                                <p class="text-sm font-bold mb-1 drop-shadow-sm line-clamp-2">{{ reel.title }}</p>
                                <p class="text-[10px] text-white/70">{{ reel.readTime }}</p>
                            </div>
                        </div>
                    </NuxtLink>
                </div>

                <!-- Right Scroll Button -->
                <button @click="scrollReels('right')" class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center z-20 hover:bg-gray-100 transition-all opacity-90 hover:opacity-100">
                    <span class="material-symbols-outlined">chevron_right</span>
                </button>
            </div>

            <!-- Feed and Articles Grid -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <!-- Left Column: Social Feed -->
                <div class="lg:col-span-2 space-y-6">
                    <NuxtLink v-for="(feed, idx) in computedFeeds" :key="idx" :to="feed.path || '#'" class="block">
                        <div class="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm transition-all hover:border-gray-200">
                            <!-- Post Header -->
                            <div class="flex justify-between mb-4">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                                        <img class="text-white text-xs font-bold" :src="feed.author.avatar" alt="User Avatar" />
                                    </div>
                                    <div>
                                        <h4 class="text-sm font-bold text-slate-900">{{ feed.author.name }}</h4>
                                        <p class="text-[10px] text-gray-400">{{ feed.author.role }}
                                            <span class="material-symbols-outlined text-[10px] align-middle">public</span>
                                        </p>
                                    </div>
                                </div>
                                <button class="text-gray-400 hover:text-black transition-colors">
                                    <span class="material-symbols-outlined">more_horiz</span>
                                </button>
                            </div>

                            <!-- Post Content -->
                            <div class="mb-5 space-y-2">
                                <h5 class="text-base font-bold text-slate-900">{{ feed.title }}</h5>
                                <p class="text-sm text-gray-600 line-clamp-3">{{ feed.description }}</p>
                            </div>

                            <!-- 1. Top Bar: Reaction & Comment Counts -->
                            <div class="flex items-center justify-between pb-3 text-xs font-medium text-gray-400">
                                <div class="flex items-center gap-1.5">
                                    <span class="inline-flex items-center justify-center w-4 h-4 rounded-full bg-slate-900/10 text-slate-900">
                                        <svg class="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24">
                                            <path d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2" />
                                        </svg>
                                    </span>
                                    <span class="text-[11px] sm:text-xs">{{ feed.likes }}</span>
                                </div>
                                <div class="flex items-center gap-3 text-[11px] sm:text-xs text-gray-400 overflow-hidden text-ellipsis whitespace-nowrap">
                                    <span>{{ feed.comments }}</span>
                                    <span>•</span>
                                    <span>{{ feed.shares }}</span>
                                </div>
                            </div>

                            <!-- 2. Bottom Bar: Action Buttons -->
                            <div class="grid grid-cols-3 gap-1 pt-2 border-t border-gray-100">
                                <button class="flex items-center justify-center gap-1.5 py-2 rounded-xl text-[11px] sm:text-xs text-gray-400 font-semibold hover:bg-gray-50 pointer-events-none">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2" /></svg> Like
                                </button>
                                <button class="flex items-center justify-center gap-1.5 py-2 rounded-xl text-[11px] sm:text-xs text-gray-400 font-semibold hover:bg-gray-50 pointer-events-none">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg> Comment
                                </button>
                                <button class="flex items-center justify-center gap-1.5 py-2 rounded-xl text-[11px] sm:text-xs text-gray-400 font-semibold hover:bg-gray-50 pointer-events-none">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg> Share
                                </button>
                            </div>
                        </div>
                    </NuxtLink>
                </div>

                <!-- Right Column: Articles -->
                <div class="space-y-8">
                    <div class="space-y-6">
                        <NuxtLink v-for="(article, idx) in computedArticles" :key="idx" :to="article.path || '#'" class="block">
                            <div class="flex gap-4 group cursor-pointer">
                                <div class="flex-1">
                                    <p class="text-[10px] font-bold text-gray-500 uppercase mb-1 tracking-wider">{{ article.category }}</p>
                                    <h4 class="text-sm font-bold text-slate-900 group-hover:text-black transition-colors line-clamp-2 leading-snug">
                                        {{ article.title }}
                                    </h4>
                                    <p class="text-[10px] text-gray-400 mt-2">{{ article.date }}</p>
                                </div>
                                <div class="w-16 h-16 rounded-xl flex-none overflow-hidden bg-gray-100 border border-gray-100">
                                    <img :src="article.image" :alt="article.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 grayscale group-hover:grayscale-0" />
                                </div>
                            </div>
                        </NuxtLink>
                    </div>

                    <div class="pt-2">
                        <NuxtLink to="/knowledge" class="inline-flex items-center gap-2 text-xs font-bold text-black group">
                            Read all articles
                            <span class="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- END: FEED -->
</template>
