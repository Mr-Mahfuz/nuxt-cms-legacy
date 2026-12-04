import { promises as fs } from 'fs'
import { join } from 'path'

export default defineEventHandler(async () => {
  try {
    const uploadsDir = join(process.cwd(), 'public', 'uploads')
    
    let files: string[] = []
    try {
      files = await fs.readdir(uploadsDir)
    } catch (e: any) {
      if (e.code === 'ENOENT') {
        // Directory doesn't exist yet, return empty list
        return { success: true, files: [] }
      }
      throw e
    }

    const fileList = files
      .filter(f => !f.startsWith('.'))
      .map(f => ({
        name: f,
        url: `/uploads/${f}`
      }))

    return {
      success: true,
      files: fileList
    }
  } catch (error: any) {
    console.error('Error reading media:', error)
    return { success: false, error: 'Failed to read media directory' }
  }
})
