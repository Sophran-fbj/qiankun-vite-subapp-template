# Notes for AI Coding Agents

This is a public qiankun sub-app template. Keep it generic and do not add company-specific domains, product names, or private API contracts.

Important constraints:

- Lifecycle is exposed via named ES exports (`mount` / `unmount` / `update`) from `vite-plugin-qiankun-lite`; `mount` and `update` must both call `setSubAppContext`.
- Use `isInShell()` (not the plugin helper / `qiankunWindow`) to decide whether the shell took over.
- In qiankun mode, auth failures notify the shell with `requestLogout()`.
- In standalone mode, `VITE_BYPASS_AUTH=true` enables local development.
- Keep global resets (`html`/`body`/`:root`) in `standalone.css`, loaded only when running standalone; scope component styles under `.subapp-root`.
- HTTP requests attach Bearer tokens from `getAccessToken()` and retry once after 401 with `ensureToken()`.
- `VITE_APP_BASENAME` must match the shell `activeRule`.
