export interface Blog {
  id: number
  title: string
  category: string[]
  description: string
  date: string
  coverImage: string
  content: string
}

export interface CreateBlogDto {
  title: string
  category: string[]
  description: string
  date: string
  coverImage: string
  content: string
}

const API_BASE_URL = 'http://localhost:3001'

export async function fetchBlogs(): Promise<Blog[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/blogs`)
    if (!response.ok) {
      throw new Error(`Failed to fetch blogs: ${response.status} ${response.statusText}`)
    }
    return response.json()
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Cannot connect to server. Make sure JSON Server is running on http://localhost:3001')
    }
    throw error
  }
}

export async function fetchBlogById(id: number): Promise<Blog> {
  try {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}`)
    if (!response.ok) {
      throw new Error(`Failed to fetch blog: ${response.status} ${response.statusText}`)
    }
    return response.json()
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Cannot connect to server. Make sure JSON Server is running on http://localhost:3001')
    }
    throw error
  }
}

export async function createBlog(data: CreateBlogDto): Promise<Blog> {
  const response = await fetch(`${API_BASE_URL}/blogs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  if (!response.ok) {
    throw new Error('Failed to create blog')
  }
  return response.json()
}

