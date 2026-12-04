import { defineNuxtPlugin } from '#app'
import BlockRenderer from '~/components/page-builder/BlockRenderer.vue'
import NestedDraggable from '~/components/page-builder/editor/NestedDraggable.vue'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component('GlobalBlockRenderer', BlockRenderer)
  nuxtApp.vueApp.component('GlobalNestedDraggable', NestedDraggable)
})
