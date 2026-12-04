import { promises as fs } from 'fs'
import { join } from 'path'
import matter from 'gray-matter'

export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)
    const { title, slug, type } = body
    
    if (!title || !slug || !type) {
      throw createError({ statusCode: 400, message: 'Missing required fields (title, slug, type)' })
    }

    // Validate type (prevent directory traversal)
    const validTypes = ['pages', 'works', 'products', 'clients']
    if (!validTypes.includes(type)) {
      throw createError({ statusCode: 400, message: 'Invalid page type.' })
    }

    // Sanitize slug
    const cleanSlug = slug.replace(/[^a-z0-9-]/gi, '-').toLowerCase()
    
    // Construct file path
    const subDir = type === 'pages' ? '' : type
    const filePath = join(process.cwd(), 'content', subDir, `${cleanSlug}.md`)

    // Check if file already exists
    try {
      await fs.access(filePath)
      throw createError({ statusCode: 409, message: 'A page with this slug already exists.' })
    } catch (e: any) {
      if (e.code !== 'ENOENT') {
         throw e
      }
    }

    // Default structure for new page
    const frontmatter: any = {
      title,
      status: 'draft',
      seo: { title, description: '' },
      blocks: [
        {
          id: crypto.randomUUID(),
          type: 'hero',
          props: {
            title,
            subtitle: 'Start building your page here.'
          },
          children: []
        }
      ]
    }

    // Add extra frontmatter
    if (type === 'works') {
        Object.assign(frontmatter, {
            client: 'New Client',
            year: new Date().getFullYear().toString(),
            category: 'Category',
            description: '',
            cover: '',
            featured: false,
            services: [],
            technologies: []
        })
    } else if (type === 'products') {
        Object.assign(frontmatter, {
            name: title,
            tagline: '',
            description: '',
            features: []
        })
    } else if (type === 'clients') {
        Object.assign(frontmatter, {
            name: title,
            logo: '',
            industry: ''
        })
    }

    const fileContent = matter.stringify('', frontmatter)

    // Ensure directory exists
    if (subDir) {
        await fs.mkdir(join(process.cwd(), 'content', subDir), { recursive: true })
    }
    
    // Write file
    await fs.writeFile(filePath, fileContent, 'utf-8')

    return {
      success: true,
      message: 'Page created successfully',
      path: type === 'pages' ? `/admin/pages/${cleanSlug}` : `/admin/${type}/${cleanSlug}`
    }
  } catch (error: any) {
    console.error('Error creating page:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      message: error.message || 'Failed to create page'
    })
  }
})
