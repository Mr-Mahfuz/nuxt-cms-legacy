import type { ZodTypeAny } from 'zod'
import type { Component } from 'vue'

export type FieldType = 'text' | 'textarea' | 'number' | 'boolean' | 'select' | 'image' | 'video' | 'array' | 'object' | 'list' | 'color'

export interface FieldDefinition {
  type: FieldType
  label: string
  default?: unknown
  options?: Array<{ label: string; value: string | number }> // for select
  itemFields?: Record<string, FieldDefinition> // for list
  schema?: ZodTypeAny // for object/array nesting
}

export interface BlockDefinition<TProps extends Record<string, any> = Record<string, any>> {
  type: string
  component: Component | (() => Promise<Component>) | any
  label: string
  category: string
  description: string
  icon: string
  defaultProps: TProps
  schema?: ZodTypeAny
  supportsChildren?: boolean
  editor: {
    fields: Record<string, FieldDefinition>
  }
}

export interface PageBlock {
  id?: string
  type: string
  props?: Record<string, any>
  children?: PageBlock[]
}

export interface EditorState {
  blocks: PageBlock[]
  selectedBlockId: string | null
  device: 'desktop' | 'tablet' | 'mobile'
  isDirty: boolean
  history: PageBlock[][]
  historyIndex: number
}
