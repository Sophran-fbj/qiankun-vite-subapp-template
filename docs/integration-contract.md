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

## Plugin / lifecycle

- The sub app uses `vite-plugin-qiankun-lite` and exposes the qiankun lifecycle as **named ES exports** (`bootstrap` / `mount` / `unmount` / `update`) from `src/main.tsx`. No `renderWithQiankun`, no inline IIFE.
- The shell stays on classic `qiankun` (`registerMicroApps` / `start`); it consumes the lite sub app's named exports without changes.
- "Am I inside the shell?" is decided by `isInShell()` (sub app side), not by the plugin helper: it returns true once the shell has injected props, and falls back to a path-prefix check before mount.

## Responsibilities

Shell:

- Owns login, logout, token refresh, navigation shell, and micro-app registration.
- Discovers child apps from `/manifest.json` (zod-validated, icon whitelist) and registers them with `name`, `entry`, `container`, `activeRule`, and `props`.
- Keeps OIDC callbacks under `/__sso/*` so the `/auth` namespace stays free for sub apps.
- Keeps `#subapp-viewport` mounted in the layout.

Sub app:

- Does not start its own OIDC flow in qiankun mode.
- Reads auth helpers through `subAppContext`.
- Uses `VITE_APP_NAME` equal to the manifest `name`, and `VITE_APP_BASENAME` equal to the shell `activeRule`.
- Uses `VITE_PUBLIC_BASE` as the production base: a same-origin path prefix (e.g. `/apps/orders/`) for same-origin deploys, or an absolute URL for cross-origin deploys.
- Scopes its own styles under `.subapp-root` and loads global resets (`standalone.css`) only when running standalone.
- On 401, calls `ensureToken()` and retries once; if still unauthorized, calls `onLogout()`.

## Invariants

- `manifest.name` must match `VITE_APP_NAME` (the `vite-plugin-qiankun-lite` registration name).
- `manifest.activeRule` must match `VITE_APP_BASENAME`.
- `manifest.entry` must point to the sub-app HTML entry URL.
- `activeRule` must not collide with shell reserved prefixes: `/__sso`, `/api`, `/assets`, `/apps`.
- In preview/prod, all chunks must load from the sub-app's `base`, not the shell origin root.
