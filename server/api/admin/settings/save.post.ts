import { promises as fs } from 'fs'
import { join } from 'path'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    
    if (!body || !body.seo) {
      throw createError({ statusCode: 400, message: 'Invalid settings payload' })
    }

    const filePath = join(process.cwd(), 'public', 'settings.json')
    await fs.writeFile(filePath, JSON.stringify(body, null, 2), 'utf-8')

    return { success: true, message: 'Settings saved successfully' }
  } catch (error: any) {
    throw createError({ statusCode: 500, message: error.message || 'Failed to save settings' })
  }
})
