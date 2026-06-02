# qiankun-vite-subapp-template

React + Vite + qiankun 子应用模板，用来创建可独立开发、也可被主应用加载的企业后台子应用。

默认适配主应用模板：<https://github.com/Sophran-fbj/qiankun-vite-shell-template>

## 兼容性说明

本模板用 [`vite-plugin-qiankun-lite`](https://www.npmjs.com/package/vite-plugin-qiankun-lite) 暴露 qiankun 生命周期。它是 `vite-plugin-qiankun` 的维护中分支，用**命名 ES export** 桥接生命周期（不再依赖 `renderWithQiankun` / 内联 IIFE / `window.proxy`），对新版 Vite 更友好。

模板采用保守锁定策略，优先保证联调流程可复现。当前验证口径：`React 19 / Vite 7 / qiankun 2.x / vite-plugin-qiankun-lite 1.x`。升级 Vite 大版本前，请重新验证：独立 `dev`、独立 `build + preview`、主应用加载子应用 `preview`、生产部署后的资源路径和路由刷新。

子应用内置：

- `vite-plugin-qiankun-lite` + 命名 export 生命周期（`bootstrap` / `mount` / `unmount` / `update`）
- `isInShell()` 统一判断是否被主应用接管（不依赖插件 helper）
- 动态 router `basename`（`createRouter()` 在 mount 时求值）
- `subAppContext` 接收主应用注入的登录态能力
- `standalone.css` 仅在独立运行时加载，避免子应用全局样式污染外壳
- HTTP 请求自动加 Bearer token
- 401 后调用 `ensureToken()` 重试一次
- Cloudflare Rocket Loader 规避插件（没用 Cloudflare 可删）

## 创建项目

```bash
gh repo create my-orders-admin --template <your-name>/qiankun-vite-subapp-template --public
cd my-orders-admin
pnpm install
cp .env.example .env.local
pnpm dev
```

默认 dev 端口：`5173`

默认 preview 端口：`4173`

## 环境变量

```env
VITE_API_BASE=/api
VITE_PUBLIC_BASE=/apps/orders/
VITE_APP_NAME=app-orders
VITE_APP_BASENAME=/orders
VITE_BYPASS_AUTH=true
```

要求：

- `VITE_APP_NAME` 等于主应用 manifest 里的 `name`，也是 `vite-plugin-qiankun-lite` 的注册名
- `VITE_APP_BASENAME` 等于主应用 manifest 里的 `activeRule`
- `VITE_PUBLIC_BASE` 是**生产**构建的 base：
  - **同源部署（推荐）**：填主应用同源下的路径前缀，如 `/apps/orders/`，末尾带斜杠 —— 这样资源走同源绝对路径，免去 CORS
  - **跨域部署**：填子应用自己的绝对 URL，如 `https://orders.example.com/`
  - 开发与独立 preview 始终用 `/`（`vite.config.ts` 已按 `mode` 处理）

## 运行模式与登录态

子应用有两套并存的登录逻辑，由 `isInShell()` 自动切换，**使用者不需要手动选择**：

| 运行方式 | 判定（`isInShell()`） | 登录态来源 | 失败/未登录行为 |
|---|---|---|---|
| **被主应用加载** | 主应用已注入 props，或路径命中 `VITE_APP_BASENAME` | `subAppContext`（主应用注入的 `getUser` / `getAccessToken` / `ensureToken`） | `ProtectedRoute` 调 `requestLogout()` 交还主应用，子应用不自己跳登录 |
| **独立运行 + `VITE_BYPASS_AUTH=true`** | 否 | 注入内置 `MOCK_USER` | 直接放行，方便单独开发 UI |
| **独立运行 + 未开 bypass** | 否 | 无 | 跳 `/auth/login`，该页只提示「鉴权归主应用管」，无登录表单 |

要点：

- `isInShell()` 不依赖 `vite-plugin-qiankun` 的 helper（其顶层求值的标志在真实 realm 里可能是 `undefined`）；优先看主应用是否已注入过 props，mount 之前按路径前缀兜底。
- 子应用在任何模式下都**不发起自己的 OIDC 流程**，登录/登出/续期都是主应用的职责。
- 实现位置：`src/shared/auth/subAppContext.ts`（`isInShell`）、`src/features/auth/hooks/useInitAuth.ts`、`src/features/auth/components/ProtectedRoute.tsx`。

## 样式隔离

主子应用同栈、共用一套 Tailwind / Shadcn 设计系统时，**不开 qiankun 样式隔离**（主题切换才能同步）。但子应用自己的全局样式仍会泄漏进外壳，模板用两层处理：

1. 子应用根节点包一层 `.subapp-root`，`index.css` 里所有基础样式都限定在该作用域内。
2. `html / body / :root` 这类顶层全局样式与完整色板放在 `src/styles/standalone.css`，由 `main.tsx` **仅在独立运行时**动态 import；qiankun 模式下这些由 shell 提供。

> 多个子应用共用同一个 shell 时，把 `.subapp-root` 改成各自唯一的类名，避免互相覆盖。

## 本地联调

子应用：

```bash
pnpm build
pnpm preview
```

主应用通过 manifest 指向子应用入口（本地 `http://localhost:4173/`），详见主应用模板 README。访问 `http://localhost:3000/orders`。

## 验证

```bash
pnpm typecheck
pnpm build
```

更多主子应用契约说明见 [docs/integration-contract.md](./docs/integration-contract.md)。
