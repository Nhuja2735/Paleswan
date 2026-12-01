import type { RouteRecord } from 'vite-react-ssg'
import Layout from '@/components/layout/Layout'

/**
 * Pages are code-split with `lazy`. vite-react-ssg resolves the matched lazy routes
 * before hydrating, so the prerendered HTML hydrates without a loading flash.
 */
export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    entry: 'src/components/layout/Layout.tsx',
    children: [
      { index: true, lazy: () => import('@/pages/Home').then((m) => ({ Component: m.default })) },
      { path: 'about', lazy: () => import('@/pages/About').then((m) => ({ Component: m.default })) },
      { path: 'programs', lazy: () => import('@/pages/Programs').then((m) => ({ Component: m.default })) },
      { path: 'events', lazy: () => import('@/pages/Events').then((m) => ({ Component: m.default })) },
      { path: 'team', lazy: () => import('@/pages/Team').then((m) => ({ Component: m.default })) },
      { path: 'contact', lazy: () => import('@/pages/Contact').then((m) => ({ Component: m.default })) },
      { path: '*', lazy: () => import('@/pages/NotFound').then((m) => ({ Component: m.default })) },
    ],
  },
]
