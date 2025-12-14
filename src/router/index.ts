import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import constantRoutes from './constantRoutes'
import asyncRoutes from './asyncRoutes'
import type { AppRouteRecordRaw } from '@/types/router'
import { useUserStore } from '@/stores/user'

// 创建路由实例
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: constantRoutes as RouteRecordRaw[]
})

// 标记是否已添加动态路由
let hasAddedRoutes = false

/**
 * 根据权限过滤路由
 * @param routes 待过滤的路由数组
 * @param permissions 用户权限列表
 * @returns 过滤后的路由数组
 */
function filterRoutesByPermission(
  routes: AppRouteRecordRaw[],
  permissions: string[]
): AppRouteRecordRaw[] {
  const result: AppRouteRecordRaw[] = []

  routes.forEach((route) => {
    const tmp = { ...route }

    // 如果路由没有权限要求，默认通过
    if (!tmp.meta?.permissions) {
      // 递归过滤子路由
      if (tmp.children) {
        tmp.children = filterRoutesByPermission(tmp.children, permissions)
      }
      result.push(tmp)
    } else {
      // 检查用户是否拥有所需权限（只要有一个权限匹配即可）
      const hasPermission = tmp.meta.permissions.some((p) => permissions.includes(p))
      if (hasPermission) {
        // 递归过滤子路由
        if (tmp.children) {
          tmp.children = filterRoutesByPermission(tmp.children, permissions)
        }
        result.push(tmp)
      }
    }
  })

  return result
}

/**
 * 设置动态路由
 * @param userPermissions 用户权限列表
 */
export function setupDynamicRoutes(userPermissions: string[]) {
  // 过滤出用户有权限访问的路由
  const permittedRoutes = filterRoutesByPermission(asyncRoutes, userPermissions)

  // 添加路由到路由实例
  permittedRoutes.forEach((route) => {
    router.addRoute(route as RouteRecordRaw)
  })

  // 添加404路由（必须在最后）
  router.addRoute({
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/403'
  })

  hasAddedRoutes = true
}

/**
 * 重置动态路由
 */
export function resetRouter() {
  if (!hasAddedRoutes) return

  // 获取所有路由
  const routes = router.getRoutes()

  // 移除动态添加的路由
  routes.forEach((route) => {
    const name = route.name
    if (name && !constantRoutes.find((r) => r.name === name)) {
      router.removeRoute(name)
    }
  })

  hasAddedRoutes = false
}

/**
 * 检查路由是否已添加
 */
export function isRoutesAdded() {
  return hasAddedRoutes
}

export default router
