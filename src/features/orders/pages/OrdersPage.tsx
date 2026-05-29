import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { http } from '@/shared/api'

const orders = [
  { id: 'ORD-1001', customer: 'Acme Inc.', status: 'Paid' },
  { id: 'ORD-1002', customer: 'Globex', status: 'Pending' },
  { id: 'ORD-1003', customer: 'Umbrella', status: 'Review' },
]

export function OrdersPage() {
  async function exampleRequest() {
    // Replace this with your own BFF endpoint. The shared http client will attach
    // Authorization and retry once after a 401 by calling shell.ensureToken().
    await http.get('/example/orders', { silent: true }).catch((error) => {
      console.log('[subapp] example request failed as expected in the template', error)
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
        <p className="text-muted-foreground">Replace this page with your first business workflow.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Example rows</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="flex items-center justify-between rounded-md border p-3">
              <div>
                <div className="font-medium">{order.id}</div>
                <div className="text-sm text-muted-foreground">{order.customer}</div>
              </div>
              <Badge variant="secondary">{order.status}</Badge>
            </div>
          ))}
          <button className="text-sm text-primary underline-offset-4 hover:underline" onClick={exampleRequest}>
            Run example authenticated request
          </button>
        </CardContent>
      </Card>
    </div>
  )
}
