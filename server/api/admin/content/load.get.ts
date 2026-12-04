import { defineEventHandler, getQuery } from 'h3'
import * as fs from 'fs/promises'
import * as path from 'path'
import matter from 'gray-matter'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const contentPath = query.path as string

    if (!contentPath) {
      return { success: false, error: 'Missing path' }
    }

    let relativePath = contentPath.replace(/^\//, '')
    if (relativePath === '') relativePath = 'index'
    if (relativePath.startsWith('pages/')) {
        relativePath = relativePath.replace('pages/', '')
    }
    
    const contentDir = path.resolve(process.cwd(), 'content')
    const fullPath = path.resolve(contentDir, `${relativePath}.md`)
    
    if (!fullPath.startsWith(contentDir)) {
      return { success: false, error: 'Invalid path' }
    }

    try {
      await fs.access(fullPath)
    } catch {
      return { success: false, error: `File not found: ${fullPath}` }
    }

    const fileContents = await fs.readFile(fullPath, 'utf-8')
    const parsed = matter(fileContents)

    return { 
      success: true, 
      page: parsed.data,
      blocks: parsed.data.blocks || [],
      rawContent: parsed.content.trim() 
    }

  } catch (error: any) {
    console.error('Error loading content:', error)
    return { success: false, error: error.message }
  }
})
