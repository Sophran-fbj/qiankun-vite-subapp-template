import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Template configuration values visible at runtime.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Runtime config</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-3 text-sm md:grid-cols-2">
            <Item label="VITE_APP_NAME" value={import.meta.env.VITE_APP_NAME || 'app-orders'} />
            <Item label="VITE_APP_BASENAME" value={import.meta.env.VITE_APP_BASENAME || '/orders'} />
            <Item label="VITE_PUBLIC_BASE" value={import.meta.env.VITE_PUBLIC_BASE || '/'} />
            <Item label="VITE_API_BASE" value={import.meta.env.VITE_API_BASE} />
          </dl>
        </CardContent>
      </Card>
    </div>
  )
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border p-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="mt-1 break-all font-mono">{value}</dd>
    </div>
  )
}
