# Notes for AI Coding Agents

This is a public qiankun sub-app template. Keep it generic and do not add company-specific domains, product names, or private API contracts.

Important constraints:

- `renderWithQiankun` must set `subAppContext` in both `mount` and `update`.
- In qiankun mode, auth failures notify the shell with `requestLogout()`.
- In standalone mode, `VITE_BYPASS_AUTH=true` enables local development.
- HTTP requests attach Bearer tokens from `getAccessToken()` and retry once after 401 with `ensureToken()`.
- `VITE_APP_BASENAME` must match the shell `activeRule`.
