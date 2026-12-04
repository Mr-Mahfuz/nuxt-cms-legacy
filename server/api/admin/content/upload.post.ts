import { promises as fs } from 'fs'
import { join, extname } from 'path'

export default defineEventHandler(async (event) => {
  try {
    const formData = await readMultipartFormData(event)
    
    if (!formData || formData.length === 0) {
      throw createError({ statusCode: 400, message: 'No file uploaded' })
    }

    const file = formData[0]
    if (!file.filename) {
      throw createError({ statusCode: 400, message: 'Invalid file' })
    }

    const ext = extname(file.filename).toLowerCase()
    const allowedExts = ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.gif', '.mp4', '.webm']
    if (!allowedExts.includes(ext)) {
      throw createError({ statusCode: 400, message: 'Invalid file type. Only images and videos are allowed.' })
    }

    const uploadsDir = join(process.cwd(), 'public', 'uploads')
    
    // Ensure directory exists
    try {
      await fs.access(uploadsDir)
    } catch {
      await fs.mkdir(uploadsDir, { recursive: true })
    }

    // Generate unique filename
    const safeName = file.filename.replace(/[^a-zA-Z0-9.-]/g, '_')
    const uniqueName = Date.now() + '_' + safeName
    const filePath = join(uploadsDir, uniqueName)

    await fs.writeFile(filePath, file.data)

    return {
      success: true,
      url: '/uploads/' + uniqueName
    }
  } catch (error: any) {
    console.error('Upload error:', error)
    throw createError({ statusCode: 500, message: error.message || 'Upload failed' })
  }
})
