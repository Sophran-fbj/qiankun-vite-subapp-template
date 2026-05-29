import { Activity, PackageCheck, RefreshCw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { getAccessToken, ensureToken } from '@/shared/auth/subAppContext'

export function DashboardPage() {
  async function inspectToken() {
    const token = await getAccessToken()
    console.log('[subapp] current token exists:', Boolean(token))
  }

  async function refreshToken() {
    const token = await ensureToken()
    console.log('[subapp] refreshed token exists:', Boolean(token))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">A small admin surface mounted by the portal shell.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard title="Runtime" value="qiankun" icon={Activity} />
        <MetricCard title="Auth owner" value="Shell" icon={PackageCheck} />
        <MetricCard title="Retry policy" value="401 once" icon={RefreshCw} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Shell contract smoke checks</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={inspectToken}>Log current token</Button>
          <Button variant="outline" onClick={refreshToken}>Call ensureToken</Button>
        </CardContent>
      </Card>
    </div>
  )
}

function MetricCard({ title, value, icon: Icon }: { title: string; value: string; icon: typeof Activity }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold">{value}</div>
      </CardContent>
    </Card>
  )
}
