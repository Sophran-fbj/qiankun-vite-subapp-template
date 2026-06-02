import { StrictMode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import { AppInit } from '@/app/AppInit'
import { Providers } from '@/app/providers'
import { createRouter } from '@/app/routes'
import { isInShell, setSubAppContext } from '@/shared/auth/subAppContext'
import './index.css'

let root: Root | null = null

function render(container?: HTMLElement) {
  const dom = container?.querySelector('#root') ?? document.getElementById('root')
  if (!dom) return
  root = createRoot(dom)
  root.render(
    <StrictMode>
      {/* .subapp-root 作用域:子应用自己的样式都限定在这个类下,避免在 qiankun 中污染外壳。
          多个子应用共用同一个 shell 时,把这个类名改成各自唯一的名字(如 .orders-app)。 */}
      <div className="subapp-root">
        <Providers>
          <AppInit>
            <RouterProvider router={createRouter()} />
          </AppInit>
        </Providers>
      </div>
    </StrictMode>,
  )
}

// 独立运行:动态加载 standalone.css(html/body/:root 全局样式与色板)。
// 这些在 qiankun 模式下由 shell 提供,所以只在独立运行时注入,避免污染外壳。
async function bootstrapStandalone() {
  await import('./styles/standalone.css')
  render()
}

if (!isInShell()) {
  void bootstrapStandalone()
}

// qiankun 生命周期 — vite-plugin-qiankun-lite 用命名 export 桥接给主应用,
// 不需要 renderWithQiankun / 内联 IIFE,也不依赖 window.proxy。
type ShellMountProps = Parameters<typeof setSubAppContext>[0] & { container?: HTMLElement }

export async function bootstrap() {}

export async function mount(props: ShellMountProps) {
  setSubAppContext(props)
  render(props.container)
}

export async function unmount() {
  root?.unmount()
  root = null
}

export async function update(props: ShellMountProps) {
  setSubAppContext(props)
}
