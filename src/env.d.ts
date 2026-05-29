/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE: string
  readonly VITE_PUBLIC_BASE?: string
  readonly VITE_APP_NAME?: string
  readonly VITE_APP_BASENAME?: string
  readonly VITE_BYPASS_AUTH?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
