import type { AdminHeader, MenuItem } from '@/types/factory'

// 主菜单配置（用于Header组件）
export const defaultMenuItems: MenuItem[] = [
  {
    id: 'index',
    label: 'menu.index',
    href: '/',
    icon: null,
    hide: false,
  },
  {
    id: 'history',
    label: '历史',
    href: '/history',
    icon: null,
    hide: false,
  },
  {
    id: 'about',
    label: '关于',
    href: '/about',
    icon: null,
  },
  {
    id: 'templates',
    label: 'menu.templates',
    href: '/templates',
    hide: false,
    children: [
      {
        id: 'dashboard',
        label: 'dashboard',
        href: '/templates/dashboard',
      },
      {
        id: 'analytics',
        label: 'analytics',
        href: '/templates/analytics',
      },
      {
        id: 'knowledge',
        label: 'knowledge',
        href: '/templates/knowledge',
      },
      {
        id: 'stats',
        label: 'stats',
        href: '/templates/stats',
      },
      {
        id: 'websocket',
        label: 'websocket',
        href: '/templates/websocket',
      },
    ],
  },
  {
    id: 'system_film',
    label: 'menu.system_film',
    href: '/user/system_film',
    hide: true,
    icon: null,
  },
  {
    id: 'admin',
    label: 'menu.admin',
    href: '/admin',
    icon: null,
  },
]

// 管理后台菜单配置
export const adminMenuItems: AdminHeader[] = [
  {
    id: '1',
    title: '仪表板',
    icon: 'Odometer',
    path: '/admin/dashboard',
  },
]
