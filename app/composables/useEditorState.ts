import { ref, computed } from 'vue'
import type { PageBlock } from '~/components/page-builder/types'
import { blockRegistry } from '~/components/page-builder/registry'

// Global state for the editor
const blocks = ref<PageBlock[]>([])
const selectedBlockId = ref<string | null>(null)
const device = ref<'desktop' | 'tablet' | 'mobile'>('desktop')
const isDirty = ref(false)
const pageData = ref<any>(null)

// History stack
const history = ref<PageBlock[][]>([])
const historyIndex = ref(-1)

export function useEditorState() {

  function generateId() {
    return Math.random().toString(36).substring(2, 9)
  }

  // Recursive tree helpers
  function findBlockAndParent(blockArray: PageBlock[], id: string, parent: PageBlock[] | null = null): { block: PageBlock, parentArray: PageBlock[], index: number } | null {
    for (let i = 0; i < blockArray.length; i++) {
      if (blockArray[i].id === id) {
        return { block: blockArray[i], parentArray: blockArray, index: i }
      }
      if (blockArray[i].children) {
        const found = findBlockAndParent(blockArray[i].children!, id, blockArray[i].children)
        if (found) return found
      }
    }
    return null
  }

  const selectedBlock = computed(() => {
    if (!selectedBlockId.value) return null
    const found = findBlockAndParent(blocks.value, selectedBlockId.value)
    return found ? found.block : null
  })

  // Deep clone helper
  function cloneTree(tree: PageBlock[]): PageBlock[] {
    return JSON.parse(JSON.stringify(tree))
  }
  
  function ensureIds(blockArray: PageBlock[]) {
    blockArray.forEach(b => {
      if (!b.id) b.id = generateId()
      
      // Auto-prefill missing props from registry synchronously
      const def = blockRegistry[b.type]
      if (def && def.defaultProps) {
        if (!b.props) b.props = {}
        for (const [key, value] of Object.entries(def.defaultProps)) {
          if (b.props[key] === undefined) {
            b.props[key] = typeof value === 'object' ? JSON.parse(JSON.stringify(value)) : value
          }
        }
      }
      
      if (b.children) ensureIds(b.children)
    })
  }

  function snapshot() {
    // Trim future history if we are in the middle of undo stack
    if (historyIndex.value < history.value.length - 1) {
      history.value = history.value.slice(0, historyIndex.value + 1)
    }
    // Limit history to 50 steps
    if (history.value.length >= 50) {
      history.value.shift()
    } else {
      historyIndex.value++
    }
    history.value.push(cloneTree(blocks.value))
    isDirty.value = true
  }

  function undo() {
    if (historyIndex.value > 0) {
      historyIndex.value--
      blocks.value = cloneTree(history.value[historyIndex.value])
      isDirty.value = true
    }
  }

  function redo() {
    if (historyIndex.value < history.value.length - 1) {
      historyIndex.value++
      blocks.value = cloneTree(history.value[historyIndex.value])
      isDirty.value = true
    }
  }

  const canUndo = computed(() => historyIndex.value > 0)
  const canRedo = computed(() => historyIndex.value < history.value.length - 1)

  function setBlocks(newBlocks: PageBlock[], page?: any) {
    if (page) {
      pageData.value = page
    }
    const cloned = cloneTree(newBlocks)
    ensureIds(cloned)
    blocks.value = cloned
    isDirty.value = false
    // Reset history
    history.value = [cloneTree(blocks.value)]
    historyIndex.value = 0
  }

  function addBlock(type: string, defaultProps: Record<string, any>, parentId: string | null = null) {
    snapshot()
    const newBlock: PageBlock = {
      id: generateId(),
      type,
      props: { ...defaultProps },
      children: []
    }
    
    if (parentId) {
      const found = findBlockAndParent(blocks.value, parentId)
      if (found) {
        if (!found.block.children) found.block.children = []
        found.block.children.push(newBlock)
      } else {
        blocks.value.push(newBlock)
      }
    } else {
      blocks.value.push(newBlock)
    }
    
    selectedBlockId.value = newBlock.id!
  }

  function selectBlock(id: string | null) {
    selectedBlockId.value = id
  }

  function updateBlockProps(id: string, props: Record<string, any>) {
    const found = findBlockAndParent(blocks.value, id)
    if (found) {
      snapshot()
      found.block.props = { ...found.block.props, ...props }
    }
  }

  function removeBlock(id: string) {
    const found = findBlockAndParent(blocks.value, id)
    if (found) {
      snapshot()
      found.parentArray.splice(found.index, 1)
      if (selectedBlockId.value === id) {
        selectedBlockId.value = null
      }
    }
  }
  
  // Recursively regenerate IDs for cloned blocks so they are unique
  function regenerateIds(block: PageBlock) {
    block.id = generateId()
    if (block.children) {
      block.children.forEach(regenerateIds)
    }
  }

  function duplicateBlock(id: string) {
    const found = findBlockAndParent(blocks.value, id)
    if (found) {
      snapshot()
      const newBlock: PageBlock = cloneTree([found.block])[0]
      regenerateIds(newBlock)
      found.parentArray.splice(found.index + 1, 0, newBlock)
      selectedBlockId.value = newBlock.id!
    }
  }

  return {
    blocks,
    pageData,
    selectedBlockId,
    selectedBlock,
    device,
    isDirty,
    canUndo,
    canRedo,
    setBlocks,
    addBlock,
    selectBlock,
    updateBlockProps,
    removeBlock,
    duplicateBlock,
    undo,
    redo,
    snapshot
  }
}
