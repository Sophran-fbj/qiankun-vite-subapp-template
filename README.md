# qiankun-vite-subapp-template

React + Vite + qiankun 子应用模板，用来创建可独立开发、也可被主应用加载的企业后台子应用。

默认适配主应用模板：<https://github.com/Sophran-fbj/qiankun-vite-shell-template>

## 兼容性说明

本模板依赖 `vite-plugin-qiankun` 暴露 qiankun 生命周期。该插件长期未维护，因此模板采用保守锁定策略，优先保证当前依赖版本下的可运行和可复现。当前验证口径：`React 19 / Vite 7 / qiankun 2.x / vite-plugin-qiankun 1.x`。

升级 Vite 大版本前，请重新验证：独立 `dev`、独立 `build + preview`、主应用加载子应用 `preview`、生产部署后的资源路径和路由刷新。

子应用内置：

- `vite-plugin-qiankun`
- `renderWithQiankun` 生命周期
- 动态 router basename
- `subAppContext` 接收主应用注入的登录态能力
- HTTP 请求自动加 Bearer token
- 401 后调用 `ensureToken()` 重试一次
- Vercel CORS 和 SPA fallback 配置

## 创建项目

```bash
gh repo create my-orders-admin --template Sophran-fbj/qiankun-vite-subapp-template --public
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
VITE_PUBLIC_BASE=http://localhost:4173/
VITE_APP_NAME=app-orders
VITE_APP_BASENAME=/orders
VITE_BYPASS_AUTH=true
```

要求：

- `VITE_APP_NAME` 等于主应用 registry 里的 `name`
- `VITE_APP_BASENAME` 等于主应用 registry 里的 `activeRule`
- `VITE_PUBLIC_BASE` 在 preview/prod 必须是子应用部署后的绝对 URL，并保留尾部 `/`

## 运行模式与登录态

子应用有两套并存的登录逻辑，由「是否被 qiankun 加载」自动切换，**使用者不需要手动选择**，但要理解它们各自在什么时候生效：

| 运行方式 | 判定条件 | 登录态来源 | 失败/未登录行为 |
|---|---|---|---|
| **被主应用加载** | `qiankunWindow.__POWERED_BY_QIANKUN__` 为真 | `subAppContext`（主应用通过 props 注入的 `getUser` / `getAccessToken` / `ensureToken`） | `ProtectedRoute` 调 `requestLogout()` 交还主应用，子应用**不自己跳登录页** |
| **独立运行 + `VITE_BYPASS_AUTH=true`** | 未被 qiankun 加载，且开关为真 | 注入内置 `MOCK_USER` | 直接放行，方便单独开发/调试 UI |
| **独立运行 + 未开 bypass** | 未被 qiankun 加载，且开关非真 | 无 | 跳 `/auth/login`，该页只提示「鉴权归主应用管」，**没有真正的登录表单** |

要点：

- **`VITE_BYPASS_AUTH` 只在独立运行时有意义**，被 qiankun 加载时这个开关会被忽略（始终走 `subAppContext`）。
- 子应用在任何模式下都**不发起自己的 OIDC 流程**——登录、登出、续期都是主应用的职责。
- 单独开发某个页面时把 `VITE_BYPASS_AUTH=true` 打开即可；要验证真实接入，则启动主应用、从主应用进入本子应用。
- 实现位置：模式切换在 `src/features/auth/hooks/useInitAuth.ts` 和 `src/features/auth/components/ProtectedRoute.tsx`。


## 主应用 registry 示例

```ts
{
  name: 'app-orders',
  title: 'Orders Admin',
  description: 'Order operations workspace',
  activeRule: '/orders',
  entry: import.meta.env.VITE_APP_ORDERS_ENTRY,
  icon: ShoppingCart,
  enabled: true,
}
```

## 本地联调

子应用：

```bash
pnpm build
pnpm preview
```

主应用 `.env.local`：

```env
VITE_APP_ORDERS_ENTRY=http://localhost:4173/
```

访问：

```txt
http://localhost:3000/orders
```

## 验证

```bash
pnpm typecheck
pnpm build
```

更多主子应用契约说明见 [docs/integration-contract.md](./docs/integration-contract.md)。
