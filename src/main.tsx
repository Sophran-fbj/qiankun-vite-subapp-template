import { StrictMode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { qiankunWindow, renderWithQiankun } from 'vite-plugin-qiankun/dist/helper'
import { AppInit } from '@/app/AppInit'
import { Providers } from '@/app/providers'
import { router } from '@/app/routes'
import { setSubAppContext } from '@/shared/auth/subAppContext'
import './index.css'

let root: Root | null = null

function render(container?: HTMLElement) {
  const dom = container?.querySelector('#root') ?? document.getElementById('root')
  if (!dom) return
  root = createRoot(dom)
  root.render(
    <StrictMode>
      <Providers>
        <AppInit>
          <RouterProvider router={router} />
        </AppInit>
      </Providers>
    </StrictMode>,
  )
}

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render()
}

renderWithQiankun({
  bootstrap() {},
  mount(props) {
    setSubAppContext(props as Parameters<typeof setSubAppContext>[0])
    render(props.container as HTMLElement | undefined)
  },
  unmount() {
    root?.unmount()
    root = null
  },
  update(props) {
    setSubAppContext(props as Parameters<typeof setSubAppContext>[0])
  },
})
