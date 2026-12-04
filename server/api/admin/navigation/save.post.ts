import { promises as fs } from 'fs'
import { join } from 'path'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    
    if (!body || !body.links) {
      throw createError({
        statusCode: 400,
        message: 'Invalid navigation payload'
      })
    }

    const filePath = join(process.cwd(), 'public', 'navigation.json')
    
    // Write formatted JSON to the file
    await fs.writeFile(filePath, JSON.stringify(body, null, 2), 'utf-8')

    return {
      success: true,
      message: 'Navigation saved successfully'
    }
  } catch (error: any) {
    console.error('Error saving navigation:', error)
    throw createError({
      statusCode: 500,
      message: error.message || 'Failed to save navigation'
    })
  }
})
