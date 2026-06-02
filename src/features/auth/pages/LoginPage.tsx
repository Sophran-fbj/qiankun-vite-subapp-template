import { Building2, Info } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldGroup } from '@/components/ui/field'
import { isInShell } from '@/shared/auth/subAppContext'

export function LoginPage() {
  const inShell = isInShell()

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2 className="size-6" />
            </div>
            <CardTitle className="text-xl">Sub App Template</CardTitle>
            <CardDescription>Authentication is owned by the portal shell.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <div className="flex items-start gap-2 rounded-md border bg-muted/40 p-3 text-sm">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div className="space-y-1">
                    <p>This sub app does not start its own OIDC flow.</p>
                    {inShell ? (
                      <p className="text-muted-foreground">Waiting for the shell to refresh the session.</p>
                    ) : (
                      <p className="text-muted-foreground">
                        For standalone local development, set <code>VITE_BYPASS_AUTH=true</code>. To test
                        integration, open the shell and navigate to this app.
                      </p>
                    )}
                  </div>
                </div>
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>
        <FieldDescription className="px-6 text-center">
          The shell injects user and token helpers through qiankun props.
        </FieldDescription>
      </div>
    </div>
  )
}
