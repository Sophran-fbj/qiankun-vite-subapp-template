# Shell/Sub-App Integration Contract

These templates are designed to be used together. The shell injects this props object into each qiankun sub app:

```ts
export type ShellInjectedProps = {
  getAccessToken?: () => Promise<string | undefined>
  getUser?: () => Promise<Record<string, unknown> | undefined>
  ensureToken?: () => Promise<string | undefined>
  onLogout?: () => void
}
```

## Responsibilities

Shell:

- Owns login, logout, token refresh, navigation shell, and micro-app registration.
- Registers child apps with `name`, `entry`, `container`, `activeRule`, and `props`.
- Keeps `#subapp-viewport` mounted in the layout.

Sub app:

- Does not start its own OIDC flow in qiankun mode.
- Reads auth helpers through `subAppContext`.
- Uses `VITE_APP_BASENAME` equal to the shell `activeRule`.
- Uses `VITE_PUBLIC_BASE` as an absolute URL for preview and production builds.
- On 401, calls `ensureToken()` and retries once; if still unauthorized, calls `onLogout()`.

## Invariants

- `registry.name` must match `qiankun(appName, ...)`.
- `registry.activeRule` must match `VITE_APP_BASENAME`.
- `registry.entry` must point to the sub-app HTML entry URL.
- In preview/prod, all chunks must load from the sub-app origin, not the shell origin.
