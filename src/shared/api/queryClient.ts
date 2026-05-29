import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      // 写操作不重试：CLAUDE.md 红线第 4-6 条，避免重复扣费/重复发布等副作用
      retry: 0,
    },
  },
})
