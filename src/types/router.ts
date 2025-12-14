import type { RouteRecordRaw } from 'vue-router'

// 扩展路由元信息类型
export interface RouteMeta {
  title?: string
  permissions?: string[]
  requiresAuth?: boolean
}

// 扩展后的路由配置类型
export interface AppRouteRecordRaw extends Omit<RouteRecordRaw, 'meta' | 'children' | 'component'> {
  meta?: RouteMeta
  children?: AppRouteRecordRaw[]
  component?: RouteRecordRaw['component']
}
