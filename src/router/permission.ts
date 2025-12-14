import router, { setupDynamicRoutes, isRoutesAdded } from './index'
import { useUserStore } from '@/stores/user'

// 白名单路由（无需登录即可访问）
const whiteList = ['/login', '/403']

// 全局前置守卫
router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  const token = userStore.getToken()

  // 设置页面标题
  if (to.meta?.title) {
    document.title = to.meta.title as string
  }

  if (token) {
    // 已登录
    if (to.path === '/login') {
      // 如果已登录，访问登录页则跳转到首页
      next({ path: '/dashboard' })
    } else {
      // 检查是否已添加动态路由
      if (!isRoutesAdded()) {
        try {
          // 获取用户权限
          const userPermissions = userStore.getUserPermissions()

          // 根据权限动态添加路由
          setupDynamicRoutes(userPermissions)

          // 重新导航到目标路由（replace: true 避免留下历史记录）
          next({ ...to, replace: true })
        } catch (error) {
          // 添加路由失败，清除token并跳转到登录页
          userStore.logout()
          next(`/login?redirect=${to.path}`)
        }
      } else {
        // 已添加动态路由，检查权限
        if (to.meta?.permissions) {
          const userPermissions = userStore.getUserPermissions()
          const hasPermission = (to.meta.permissions as string[]).some((p) =>
            userPermissions.includes(p)
          )

          if (hasPermission) {
            next()
          } else {
            // 无权限，跳转到403页面
            next('/403')
          }
        } else {
          // 不需要权限验证，直接通过
          next()
        }
      }
    }
  } else {
    // 未登录
    if (whiteList.includes(to.path)) {
      // 白名单路由，直接通过
      next()
    } else {
      // 其他路由，跳转到登录页
      next(`/login?redirect=${to.path}`)
    }
  }
})

// 全局后置守卫
router.afterEach(() => {
  // 可以在这里添加一些后置处理，比如关闭loading等
})
