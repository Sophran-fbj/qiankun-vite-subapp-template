import { requestLogout } from '@/shared/auth/subAppContext'

export async function logout() {
  // In qiankun mode this delegates to the shell. In standalone mock mode it is a no-op.
  requestLogout()
}
