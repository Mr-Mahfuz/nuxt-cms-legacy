<script setup lang="ts">
import { ref, computed } from 'vue'
import type { PageBlock } from '../types'

const props = defineProps<{
    block: PageBlock
}>()

const TARGET_WHATSAPP_NUMBER = "8801745863454"

const defaultRoles = [
    { name: 'Data & AI Engineer', desc: 'Data pipelines, ML models and AI automation', icon: 'smart_toy', count: 0 },
    { name: 'Technical Lead', desc: 'Architecture, planning and technical guidance', icon: 'architecture', count: 0 },
    { name: 'Backend Engineer', desc: 'APIs, integrations and business logic', icon: 'terminal', count: 0 },
    { name: 'Frontend Engineer', desc: 'Interfaces, dashboards and web experiences', icon: 'web', count: 0 },
    { name: 'Mobile Engineer', desc: 'Flutter, Android and cross-platform products', icon: 'smartphone', count: 0 },
    { name: 'QA Engineer', desc: 'Testing, automation and release confidence', icon: 'fact_check', count: 0 }
]

const roles = ref(
    (props.block.props?.roles || defaultRoles).map((r: any) => ({ ...r, count: 0 }))
)

const totalEngineers = computed(() => roles.value.reduce((sum, role) => sum + role.count, 0))

const isModalOpen = ref(false)
const formName = ref('')
const formCompany = ref('')

function increment(index: number) {
    roles.value[index].count++
}

function decrement(index: number) {
    if (roles.value[index].count > 0) {
        roles.value[index].count--
    }
}

function openModal() {
    if (totalEngineers.value > 0) {
        isModalOpen.value = true
    }
}

function submitWhatsApp() {
    let teamDetails = roles.value
        .filter(r => r.count > 0)
        .map(r => `• *${r.name}*: ${r.count}`)

    let message = `Hi! I would like to request a dedicated engineering team.\n\n`
    message += `*Name:* ${formName.value}\n`
    if (formCompany.value) {
        message += `*Company:* ${formCompany.value}\n`
    }
    message += `\n*Requested Team Stack (${totalEngineers.value} Total):*\n`
    message += teamDetails.join("\n")
    message += `\n\nPlease let me know the next steps for discussion.`

    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${TARGET_WHATSAPP_NUMBER}?text=${encodedMessage}`
    
    window.open(whatsappUrl, "_blank")
    isModalOpen.value = false
}
</script>

<template>
    <!-- BEGIN: STAFF AUGMENTATION -->
    <section class="relative overflow-hidden bg-white py-24 md:py-32" id="dedicated-teams">
        <div class="mx-auto max-w-[1200px] px-4 md:px-6">
            <div class="mb-14 text-center md:mb-20">
                <h2 class="mx-auto max-w-4xl text-4xl font-extrabold tracking-[-0.04em] text-gray-900 md:text-6xl">
                    Add the people you need.<br class="hidden md:block"> Skip the hiring drag.
                </h2>
            </div>

            <div class="grid items-stretch gap-6 lg:grid-cols-[0.88fr_1.12fr]">
                <!-- Left Static Box -->
                <div class="flex flex-col rounded-[28px] bg-gray-50/80 p-7 md:p-10 border border-gray-100">
                    <div class="mb-10">
                        <span
                            class="inline-flex items-center gap-2 rounded-full border border-gray-200/60 bg-white px-3 py-2 text-xs font-semibold text-gray-700">
                            <span class="h-2 w-2 rounded-full bg-emerald-500"></span>
                            Flexible team extension
                        </span>
                        <h3 class="mt-7 max-w-xl text-3xl font-bold tracking-[-0.035em] text-gray-900 md:text-4xl">
                            A ready engineering team without building another company inside yours.
                        </h3>
                        <p class="mt-5 max-w-xl text-sm leading-7 text-gray-500 md:text-base">
                            Work directly with vetted engineers while Rigg takes care of hiring, retention, local
                            compliance and operational overhead.
                        </p>
                    </div>

                    <div class="grid gap-3 sm:grid-cols-2">
                        <div class="rounded-2xl border border-gray-200/50 bg-white p-5">
                            <span class="material-symbols-outlined mb-4 text-[24px] text-gray-700">group_add</span>
                            <h4 class="text-sm font-bold text-gray-900">Scale as needed</h4>
                            <p class="mt-2 text-xs leading-5 text-gray-500">Add one specialist or form a complete
                                delivery team.</p>
                        </div>
                        <div class="rounded-2xl border border-gray-200/50 bg-white p-5">
                            <span class="material-symbols-outlined mb-4 text-[24px] text-gray-700">verified_user</span>
                            <h4 class="text-sm font-bold text-gray-900">Senior-led delivery</h4>
                            <p class="mt-2 text-xs leading-5 text-gray-500">Technical direction and quality oversight
                                stay built in.</p>
                        </div>
                        <div class="rounded-2xl border border-gray-200/50 bg-white p-5">
                            <span class="material-symbols-outlined mb-4 text-[24px] text-gray-700">receipt_long</span>
                            <h4 class="text-sm font-bold text-gray-900">One monthly invoice</h4>
                            <p class="mt-2 text-xs leading-5 text-gray-500">Simple commercial management with no payroll
                                complexity.</p>
                        </div>
                        <div class="rounded-2xl border border-gray-200/50 bg-white p-5">
                            <span class="material-symbols-outlined mb-4 text-[24px] text-gray-700">forum</span>
                            <h4 class="text-sm font-bold text-gray-900">Direct communication</h4>
                            <p class="mt-2 text-xs leading-5 text-gray-500">Stay close to the people designing and
                                building your product.</p>
                        </div>
                    </div>

                    <div class="mt-auto flex flex-row items-center gap-2 sm:gap-3 pt-10">
                        <a href="./contact/"
                            class="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gray-900 px-3.5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-white transition hover:bg-black text-center whitespace-nowrap">
                            Build your team
                            <span class="material-symbols-outlined text-[16px] sm:text-[18px]">arrow_forward</span>
                        </a>
                        <NuxtLink to="/services/dedicated-development-teams"
                            class="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-gray-200/80 bg-white px-3.5 sm:px-6 py-3 text-xs sm:text-sm font-semibold text-gray-700 transition hover:bg-gray-50 text-center whitespace-nowrap">
                            How it works
                        </NuxtLink>
                    </div>
                </div>

                <!-- Right Interactive Counter-based Builder -->
                <div class="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-gray-100 bg-white p-6 md:p-8 shadow-sm">
                    <div>
                        <div class="mb-6 flex items-center justify-between gap-4">
                            <div>
                                <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Interactive Builder</p>
                                <h3 class="mt-1 text-2xl font-bold tracking-[-0.03em] text-gray-900">Build your team stack</h3>
                            </div>
                            <span class="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 border border-gray-200/60">
                                Select quantity
                            </span>
                        </div>

                        <div class="space-y-3">
                            <article v-for="(role, idx) in roles" :key="idx" 
                                :class="[
                                    'team-card group flex items-center gap-4 rounded-2xl border p-4 transition-all duration-200',
                                    role.count > 0 ? 'border-gray-900 bg-gray-50/50' : 'border-gray-100 bg-white'
                                ]">
                                <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gray-100 text-gray-900 transition-transform group-hover:scale-105">
                                    <span class="material-symbols-outlined">{{ role.icon }}</span>
                                </div>
                                <div class="min-w-0 flex-1">
                                    <h4 class="text-sm font-bold text-gray-900">{{ role.name }}</h4>
                                    <p class="mt-1 text-xs text-gray-500">{{ role.desc }}</p>
                                </div>

                                <!-- Modern Minimal Counter -->
                                <div class="flex items-center rounded-full border border-gray-200 bg-gray-50/80 p-1 shadow-inner select-none">
                                    <button @click="decrement(idx)" type="button" class="btn-decrement flex h-7 w-7 items-center justify-center rounded-full text-gray-500 transition hover:bg-white hover:text-gray-900 hover:shadow-sm active:scale-90">
                                        <span class="material-symbols-outlined text-[16px]">remove</span>
                                    </button>
                                    <span class="role-count min-w-[28px] text-center text-xs font-extrabold text-gray-900">{{ role.count }}</span>
                                    <button @click="increment(idx)" type="button" class="btn-increment flex h-7 w-7 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-900 hover:text-white hover:shadow-sm active:scale-90">
                                        <span class="material-symbols-outlined text-[16px]">add</span>
                                    </button>
                                </div>
                            </article>
                        </div>
                    </div>

                    <!-- Bottom Action Bar -->
                    <div class="mt-6 rounded-2xl border border-gray-100 bg-gray-50/70 p-4 transition-all">
                        <div class="flex items-center justify-between gap-4">
                            <div>
                                <div class="text-[11px] font-semibold text-gray-400">Total Selected</div>
                                <div class="text-base font-bold text-gray-900"><span>{{ totalEngineers }}</span> Engineers</div>
                            </div>
                            <button @click="openModal" :disabled="totalEngineers === 0"
                                :class="[
                                    'inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-all',
                                    totalEngineers > 0 ? 'bg-gray-900 text-white hover:bg-black cursor-pointer shadow-sm' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                ]">
                                <span>Request Selected Team</span>
                                <span class="material-symbols-outlined text-[16px]">send</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Modal -->
    <div v-if="isModalOpen" class="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
        <div class="flex max-h-[85vh] w-full max-w-xl flex-col rounded-3xl bg-white p-6 md:p-8 shadow-2xl transition-all">
            <!-- Header (Fixed at top) -->
            <div class="flex items-center justify-between border-b border-gray-100 pb-4 shrink-0">
                <h3 class="text-xl font-bold text-gray-900">Complete Request</h3>
                <button @click="isModalOpen = false" type="button" class="rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700">
                    <span class="material-symbols-outlined">close</span>
                </button>
            </div>

            <!-- Scrollable Form Body -->
            <form @submit.prevent="submitWhatsApp" class="mt-6 flex flex-1 flex-col overflow-y-auto pr-1 space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label for="user-name" class="block text-xs font-semibold text-gray-700">Your Name *</label>
                        <input v-model="formName" type="text" id="user-name" required placeholder="John Doe" class="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-1 focus:ring-gray-900">
                    </div>

                    <div>
                        <label for="company-name" class="block text-xs font-semibold text-gray-700">Company Name (Optional)</label>
                        <input v-model="formCompany" type="text" id="company-name" placeholder="Acme Inc." class="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-1 focus:ring-gray-900">
                    </div>
                </div>

                <!-- Team Summary Section with Scrollbar -->
                <div class="rounded-2xl border border-gray-100 bg-gray-50/80 p-4">
                    <p class="text-xs font-semibold text-gray-500 mb-2">Team Summary:</p>
                    <div class="max-h-40 overflow-y-auto pr-1">
                        <ul class="space-y-1.5 text-xs font-medium text-gray-800">
                            <li v-for="role in roles.filter(r => r.count > 0)" :key="role.name">• {{ role.name }}: {{ role.count }}</li>
                        </ul>
                    </div>
                </div>

                <!-- Submit Button -->
                <button type="submit" class="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-black py-3 text-sm font-semibold text-white transition hover:bg-gray-800 shrink-0">
                    <span>Send Request via WhatsApp</span>
                    <span class="material-symbols-outlined text-[18px]">chat</span>
                </button>
            </form>
        </div>
    </div>
</template>
