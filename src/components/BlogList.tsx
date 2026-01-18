import { useQuery } from '@tanstack/react-query'
import { fetchBlogs } from '@/api/blogApi'
import { BlogCard } from './BlogCard'
import { Skeleton } from './ui/skeleton'
import { Card } from './ui/card'

interface BlogListProps {
  onBlogSelect: (id: number) => void
  selectedId: number | null
}

export function BlogList({ onBlogSelect, selectedId }: BlogListProps) {
  const { data: blogs, isLoading, error } = useQuery({
    queryKey: ['blogs'],
    queryFn: fetchBlogs,
  })

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-6">
            <Skeleton className="h-4 w-20 mb-4" />
            <Skeleton className="h-6 w-full mb-2" />
            <Skeleton className="h-4 w-32 mb-4" />
            <Skeleton className="h-16 w-full" />
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Card className="p-6">
        <p className="text-destructive font-medium mb-2">Error loading blogs</p>
        <p className="text-sm text-muted-foreground">
          {error instanceof Error ? error.message : 'Unknown error occurred'}
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          Make sure JSON Server is running on port 3001
        </p>
      </Card>
    )
  }

  if (!blogs || blogs.length === 0) {
    return (
      <Card className="p-6">
        <p className="text-muted-foreground">No blogs found. Create your first blog!</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          onClick={() => onBlogSelect(blog.id)}
          isSelected={selectedId === blog.id}
        />
      ))}
    </div>
  )
}

