import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-start gap-3">
      <h1 className="text-2xl font-bold">页面不存在</h1>
      <p className="text-sm text-muted-foreground">您访问的路径不存在或已被移除。</p>
      <Button asChild size="sm">
        <Link to="/templates">返回首页</Link>
      </Button>
    </div>
  )
}
