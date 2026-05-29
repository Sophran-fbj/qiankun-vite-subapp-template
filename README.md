# qiankun-vite-subapp-template

React + Vite + qiankun 子应用模板，用来创建可独立开发、也可被主应用加载的企业后台子应用。

默认适配主应用模板：`qiankun-vite-shell-template`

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
VITE_PUBLIC_BASE=http://localhost:4173/
VITE_APP_NAME=app-orders
VITE_APP_BASENAME=/orders
VITE_BYPASS_AUTH=true
```

要求：

- `VITE_APP_NAME` 等于主应用 registry 里的 `name`
- `VITE_APP_BASENAME` 等于主应用 registry 里的 `activeRule`
- `VITE_PUBLIC_BASE` 在 preview/prod 必须是子应用部署后的绝对 URL，并保留尾部 `/`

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
