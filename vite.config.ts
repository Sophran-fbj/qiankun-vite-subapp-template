import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import qiankun from 'vite-plugin-qiankun-lite'

// 若主应用域名启用了 Cloudflare Rocket Loader,它会把 <script> 的 type 改写成
// "<hash>-text/javascript" 让浏览器不识别、自己接管延迟执行。qiankun 的 import-html-entry
// 也认不出这种伪 type,导致子应用内联脚本不执行。data-cfasync="false" 是 Cloudflare 官方
// 的 opt-out 属性,Rocket Loader 看到就跳过。没用 Cloudflare 的可以删掉这个插件。
function disableCloudflareRocketLoader(): Plugin {
  return {
    name: 'cf-rocket-disable',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(/<script\b(?![^>]*\bdata-cfasync=)/g, '<script data-cfasync="false"')
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const appName = env.VITE_APP_NAME || 'app-orders'

  // 同源部署:生产把子应用挂到主应用同源的路径前缀下(如 /apps/orders/),资源走该前缀的
  // 绝对路径,既避免 qiankun 把 chunk 拼到主应用根导致 404、又免去跨域。开发与独立 preview 用 '/'。
  // 跨域部署时把 VITE_PUBLIC_BASE 设成子应用自己的绝对 URL(末尾带斜杠)。
  const publicBase = mode === 'production' ? env.VITE_PUBLIC_BASE || '/' : '/'

  return {
    base: publicBase,
    // qiankun-lite 用命名 ES export + promise 占位桥接生命周期,不再需要 useDevMode 开关
    plugins: [react(), tailwindcss(), qiankun({ name: appName }), disableCloudflareRocketLoader()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 5173,
      cors: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    },
    preview: {
      port: 4173,
      cors: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    },
  }
})
