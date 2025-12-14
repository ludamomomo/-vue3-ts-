import type { AppRouteRecordRaw } from '@/types/router'

// 动态路由（需要权限才能访问）
const asyncRoutes: AppRouteRecordRaw[] = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: {
      title: '数据看板',
      permissions: ['dashboard:view'],
      requiresAuth: true
    }
  },
  {
    path: '/flow',
    name: 'FlowLayout',
    redirect: '/flow/create',
    meta: {
      title: '流程管理',
      requiresAuth: true
    },
    children: [
      {
        path: 'create',
        name: 'FlowCreate',
        component: () => import('@/views/flow/Create.vue'),
        meta: {
          title: '创建流程',
          permissions: ['flow:create'],
          requiresAuth: true
        }
      },
      {
        path: 'approve',
        name: 'FlowApprove',
        component: () => import('@/views/flow/Approve.vue'),
        meta: {
          title: '审批流程',
          permissions: ['flow:approve'],
          requiresAuth: true
        }
      }
    ]
  }
]

export default asyncRoutes
