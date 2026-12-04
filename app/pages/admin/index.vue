<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ref } from 'vue'

definePageMeta({
  layout: false,
  middleware: 'admin'
})

// Query all works (case studies)
const { data: works } = await useAsyncData('admin-works-list', () => {
  return queryCollection('works').all()
})
const { data: pages } = await useAsyncData('admin-pages-list', () => {
  return queryCollection('pages').all()
})

const activeTab = ref('works')
const isSaving = ref(false)
const showCreateModal = ref(false)
const createForm = ref({ title: '', slug: '', type: 'works' })

async function createPage() {
  isSaving.value = true
  try {
    const res = await $fetch('/api/admin/content/create', {
      method: 'POST',
      body: createForm.value
    })
    
    // Redirect to the newly created page to edit it
    navigateTo(res.path)
  } catch (e: any) {
    alert(e.data?.message || 'Failed to create page')
  } finally {
    isSaving.value = false
  }
}

// Navigation Editor State
const { data: navData } = await useFetch('/navigation.json')
const navigation = ref({
  links: navData.value?.links ? [...navData.value.links] : [],
  cta: navData.value?.cta ? { ...navData.value.cta } : { label: '', url: '' }
})

function addNavLink() {
  navigation.value.links.push({ label: 'New Link', url: '/' })
}

function removeNavLink(index: number) {
  navigation.value.links.splice(index, 1)
}

async function saveNavigation() {
  isSaving.value = true
  try {
    await $fetch('/api/admin/navigation/save', {
      method: 'POST',
      body: navigation.value
    })
    alert('Navigation saved successfully!')
  } catch (e) {
    alert('Failed to save navigation')
  } finally {
    isSaving.value = false
  }
}

// Settings Editor State
const { data: settingsData } = await useFetch('/settings.json')
const settings = ref({
  seo: settingsData.value?.seo ? { ...settingsData.value.seo } : { title: '', description: '', ogImage: '' }
})

async function saveSettings() {
  isSaving.value = true
  try {
    await $fetch('/api/admin/settings/save', {
      method: 'POST',
      body: settings.value
    })
    alert('Settings saved successfully!')
  } catch (e) {
    alert('Failed to save settings')
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <!-- Admin Header -->
    <header class="bg-white border-b border-gray-200 h-16 flex items-center px-6 shrink-0 shadow-sm z-10 relative">
      <div class="flex items-center gap-2">
        <span class="material-symbols-outlined text-blue-600 text-2xl">dashboard</span>
        <h1 class="font-bold text-gray-800 text-lg tracking-tight">Nuxt CMS</h1>
      </div>
      <div class="ml-10 flex gap-1">
        <button 
          @click="activeTab = 'works'"
          :class="['px-4 py-2 text-sm font-medium rounded-lg transition-colors', activeTab === 'works' ? 'bg-gray-100 text-black' : 'text-gray-500 hover:text-black']"
        >
          Case Studies
        </button>
        <button 
          @click="activeTab = 'pages'"
          :class="['px-4 py-2 text-sm font-medium rounded-lg transition-colors', activeTab === 'pages' ? 'bg-gray-100 text-black' : 'text-gray-500 hover:text-black']"
        >
          Pages
        </button>
        <button 
          @click="activeTab = 'navigation'"
          :class="['px-4 py-2 text-sm font-medium rounded-lg transition-colors', activeTab === 'navigation' ? 'bg-gray-100 text-black' : 'text-gray-500 hover:text-black']"
        >
          Navigation
        </button>
        <button 
          @click="activeTab = 'settings'"
          :class="['px-4 py-2 text-sm font-medium rounded-lg transition-colors', activeTab === 'settings' ? 'bg-gray-100 text-black' : 'text-gray-500 hover:text-black']"
        >
          Settings
        </button>
      </div>
      <NuxtLink to="/" class="ml-auto text-sm text-blue-600 hover:underline flex items-center gap-1 font-medium">
        View Live Site <span class="material-symbols-outlined text-sm">open_in_new</span>
      </NuxtLink>
    </header>

    <!-- Main Content -->
    <main class="flex-1 max-w-5xl w-full mx-auto p-8">
      
      <!-- Works List -->
      <div v-if="activeTab === 'works'" class="animate-fade-in-up">
        <div class="flex justify-between items-end mb-6">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Case Studies</h2>
          </div>
        </div>
        <div class="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-gray-50/50 border-b border-gray-200">
                <th class="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                <th class="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Client</th>
                <th class="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr v-for="work in works" :key="work.path" class="hover:bg-gray-50/50 transition-colors group">
                <td class="px-6 py-4">
                  <div class="font-medium text-gray-900">{{ work.title }}</div>
                  <div class="text-xs text-gray-500 font-mono mt-0.5">{{ work.path.replace('/works/', '') }}.md</div>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
                    {{ work.client || 'Unknown' }}
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <NuxtLink 
                    :to="`/admin${work.path}`"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 hover:text-black transition-colors shadow-sm"
                  >
                    <span class="material-symbols-outlined text-[16px]">edit</span>
                    Edit Page
                  </NuxtLink>
                </td>
              </tr>
              <tr v-if="!works || works.length === 0">
                <td colspan="3" class="px-6 py-12 text-center text-gray-500">
                  No case studies found.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Pages List -->
      <div v-if="activeTab === 'pages'" class="animate-fade-in-up">
        <div class="flex justify-between items-end mb-6">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Standard Pages</h2>
            <p class="text-sm text-gray-500 mt-1">Manage global site pages like About, Services, etc.</p>
          </div>
          <button @click="showCreateModal = true; createForm.type = 'pages'" class="bg-black text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-800 transition flex items-center gap-1">
            <span class="material-symbols-outlined text-[18px]">add</span> New Page
          </button>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="page in pages" :key="page.id" class="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow flex items-center justify-between">
            <div>
              <h3 class="font-bold text-gray-900">{{ page.title }}</h3>
              <div class="text-xs text-gray-500 font-mono mt-0.5">{{ page.path.replace('/', '') }}.md</div>
            </div>
            <NuxtLink :to="`/admin/pages/${page.path.replace(/^\//, '')}`" class="w-10 h-10 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-black hover:bg-gray-100 transition">
              <span class="material-symbols-outlined text-[18px]">edit</span>
            </NuxtLink>
          </div>
          <div v-if="!pages || pages.length === 0" class="col-span-3 py-10 text-center text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-300">
            No custom pages found. Create one to get started.
          </div>
        </div>
      </div>

      <!-- Navigation Editor -->
      <div v-if="activeTab === 'navigation'" class="animate-fade-in-up">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Navigation Settings</h2>
            <p class="text-sm text-gray-500 mt-1">Manage the global Navbar links and Call-to-Action button.</p>
          </div>
          <button 
            @click="saveNavigation" 
            :disabled="isSaving"
            class="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm flex items-center gap-2 disabled:opacity-50"
          >
            <span class="material-symbols-outlined text-[18px]">{{ isSaving ? 'sync' : 'save' }}</span>
            {{ isSaving ? 'Saving...' : 'Save Navigation' }}
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Main Links -->
          <div class="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <div class="flex justify-between items-center mb-4">
              <h3 class="font-bold text-gray-800">Menu Links</h3>
              <button @click="addNavLink" class="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1">
                <span class="material-symbols-outlined text-[14px]">add</span> Add Link
              </button>
            </div>
            
            <div class="space-y-3">
              <div v-for="(link, idx) in navigation.links" :key="idx" class="flex gap-2 items-start bg-gray-50 p-3 rounded-lg border border-gray-100">
                <div class="flex-1 space-y-2">
                  <div>
                    <label class="text-[10px] font-bold text-gray-500 uppercase">Label</label>
                    <input v-model="link.label" type="text" class="w-full bg-white border border-gray-200 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-blue-500" />
                  </div>
                  <div>
                    <label class="text-[10px] font-bold text-gray-500 uppercase">URL / Path</label>
                    <input v-model="link.url" type="text" class="w-full bg-white border border-gray-200 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-blue-500 font-mono" />
                  </div>
                </div>
                <button @click="removeNavLink(idx)" class="text-red-400 hover:text-red-600 p-1 mt-5">
                  <span class="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
            </div>
            <div v-if="navigation.links.length === 0" class="text-sm text-gray-500 text-center py-4">No menu links.</div>
          </div>

          <!-- CTA Button -->
          <div class="bg-white border border-gray-200 rounded-xl shadow-sm p-6 h-fit">
            <h3 class="font-bold text-gray-800 mb-4">Call To Action Button</h3>
            <div class="space-y-4">
              <div>
                <label class="block text-xs font-bold text-gray-700 mb-1">Button Label</label>
                <input v-model="navigation.cta.label" type="text" placeholder="e.g. Start a project" class="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white" />
              </div>
              <div>
                <label class="block text-xs font-bold text-gray-700 mb-1">Button URL</label>
                <input v-model="navigation.cta.url" type="text" placeholder="e.g. /contact" class="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white font-mono" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Create Page Modal -->
      <div v-if="showCreateModal" class="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm animate-fade-in">
        <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-slide-up">
          <div class="flex items-center justify-between p-5 border-b border-gray-100">
            <h3 class="font-bold text-lg text-gray-900">
              Create New {{ createForm.type === 'works' ? 'Case Study' : 'Page' }}
            </h3>
            <button @click="showCreateModal = false" class="text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 p-1">
              <span class="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <div class="p-5 space-y-4">
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Page Title</label>
              <input 
                v-model="createForm.title" 
                type="text" 
                placeholder="e.g. About Us" 
                class="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
                @input="createForm.slug = createForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')"
              />
            </div>
            
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">URL Slug</label>
              <div class="flex items-stretch">
                <span class="bg-gray-100 border border-r-0 border-gray-200 rounded-l-lg px-3 py-2.5 text-sm text-gray-500 font-mono flex items-center">
                  /{{ createForm.type === 'works' ? 'works/' : '' }}
                </span>
                <input 
                  v-model="createForm.slug" 
                  type="text" 
                  placeholder="about-us" 
                  class="flex-1 bg-gray-50 border border-gray-200 rounded-r-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 focus:bg-white font-mono transition-colors" 
                />
              </div>
            </div>
          </div>
          
          <div class="p-5 bg-gray-50 border-t border-gray-100 flex justify-end gap-2">
            <button @click="showCreateModal = false" class="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors">
              Cancel
            </button>
            <button 
              @click="createPage" 
              :disabled="!createForm.title || !createForm.slug || isSaving"
              class="px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <span v-if="isSaving" class="material-symbols-outlined text-[16px] animate-spin">refresh</span>
              {{ isSaving ? 'Creating...' : 'Create' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Global Settings Editor -->
      <div v-if="activeTab === 'settings'" class="animate-fade-in-up">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Global Settings</h2>
            <p class="text-sm text-gray-500 mt-1">Manage global site configuration and SEO defaults.</p>
          </div>
          <button 
            @click="saveSettings" 
            :disabled="isSaving"
            class="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm flex items-center gap-2 disabled:opacity-50"
          >
            <span class="material-symbols-outlined text-[18px]">{{ isSaving ? 'sync' : 'save' }}</span>
            {{ isSaving ? 'Saving...' : 'Save Settings' }}
          </button>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl shadow-sm p-6 max-w-2xl">
          <h3 class="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span class="material-symbols-outlined text-[20px] text-gray-500">search</span> SEO Configuration
          </h3>
          <div class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Site Title Default</label>
              <input v-model="settings.seo.title" type="text" class="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white" />
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Global Meta Description</label>
              <textarea v-model="settings.seo.description" rows="3" class="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white"></textarea>
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Default OpenGraph Image URL</label>
              <input v-model="settings.seo.ogImage" type="text" class="w-full bg-gray-50 border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:bg-white font-mono" />
            </div>
          </div>
        </div>
      </div>

    </main>
  </div>
</template>
