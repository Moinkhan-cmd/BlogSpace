import { Blog } from '@/api/blogApi'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'

interface BlogCardProps {
  blog: Blog
  onClick: () => void
  isSelected?: boolean
}

export function BlogCard({ blog, onClick, isSelected }: BlogCardProps) {
  return (
    <Card className={`cursor-pointer hover:shadow-md transition-shadow ${isSelected ? 'ring-2 ring-primary' : ''}`} onClick={onClick}>
      <CardHeader>
        <div className="flex flex-wrap gap-2 mb-2">
          {blog.category.map((cat) => (
            <Badge key={cat} variant="secondary">
              {cat}
            </Badge>
          ))}
        </div>
        <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
        <CardDescription>{new Date(blog.date).toLocaleDateString()}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {blog.description}
        </p>
      </CardContent>
    </Card>
  )
}

