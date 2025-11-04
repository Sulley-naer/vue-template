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
    id: 'knowledge',
    label: '知识库',
    href: '/knowledge',
    icon: null,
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
    hide: true,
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
  {
    id: '3',
    title: '用户管理',
    icon: 'User',
    path: '/admin/userManage',
    // children: [
    //   { id: '2-1', title: '用户列表', icon: 'UserFilled', path: '/admin/userManage' },
    // ]
  },
  {
    id: '10',
    title: '操作日志',
    icon: 'CollectionTag',
    path: '/admin/log',
  },
  {
    id: '12',
    title: '文件管理',
    icon: 'files',
    path: '/admin/files',
  },
  {
    id: '12',
    title: '系统配置',
    icon: 'Tools',
    path: '/admin/systemConfig',
  },
]
