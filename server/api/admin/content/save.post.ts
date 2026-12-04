import { defineEventHandler, readBody } from 'h3'
import * as fs from 'fs/promises'
import * as path from 'path'
import matter from 'gray-matter'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { path: contentPath, pageContent } = body

    if (!contentPath || !pageContent) {
      return { success: false, error: 'Missing path or pageContent' }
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

    parsed.data.title = pageContent.title || parsed.data.title
    parsed.data.description = pageContent.description || parsed.data.description
    
    // The editor now passes down any legacy markdown text as a 'markdownBody' block.
    // By saving it inside the blocks array, we preserve user ordering.
    // Therefore, we must wipe the legacy raw markdown body to prevent duplication.
    parsed.content = '\n'
    parsed.data.blocks = pageContent.blocks

    // Clean undefined values to prevent js-yaml dump errors
    function cleanUndefined(obj: any): any {
      if (Array.isArray(obj)) {
        return obj.map(cleanUndefined).filter(v => v !== undefined);
      } else if (obj !== null && typeof obj === 'object') {
        const newObj: any = {};
        for (const key in obj) {
          if (obj[key] !== undefined) {
            newObj[key] = cleanUndefined(obj[key]);
          }
        }
        return newObj;
      }
      return obj;
    }

    parsed.data = cleanUndefined(parsed.data);

    const updatedContent = matter.stringify(parsed.content, parsed.data)
    await fs.writeFile(fullPath, updatedContent, 'utf-8')

    return { success: true, message: 'Page saved successfully' }

  } catch (error: any) {
    console.error('Error saving content:', error)
    return { success: false, error: error.message }
  }
})
