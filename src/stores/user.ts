import { reactive } from 'vue'
import type { UserInfo } from '@/types/user'

// 用户状态
interface UserState {
  token: string | null
  userInfo: UserInfo | null
}

// 创建响应式状态
const state = reactive<UserState>({
  token: localStorage.getItem('token') || null,
  userInfo: localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo')!)
    : null
})

// 用户Store
export const useUserStore = () => {
  // 获取Token
  const getToken = () => state.token

  // 设置Token
  const setToken = (token: string) => {
    state.token = token
    localStorage.setItem('token', token)
  }

  // 获取用户信息
  const getUserInfo = () => state.userInfo

  // 设置用户信息
  const setUserInfo = (userInfo: UserInfo) => {
    state.userInfo = userInfo
    localStorage.setItem('userInfo', JSON.stringify(userInfo))
  }

  // 获取用户权限列表
  const getUserPermissions = (): string[] => {
    return state.userInfo?.permissions || []
  }

  // 获取用户角色列表
  const getUserRoles = (): string[] => {
    return state.userInfo?.roles || []
  }

  // 检查是否有某个权限
  const hasPermission = (permission: string): boolean => {
    return getUserPermissions().includes(permission)
  }

  // 检查是否有某个角色
  const hasRole = (role: string): boolean => {
    return getUserRoles().includes(role)
  }

  // 清空用户信息（登出）
  const logout = () => {
    state.token = null
    state.userInfo = null
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  return {
    getToken,
    setToken,
    getUserInfo,
    setUserInfo,
    getUserPermissions,
    getUserRoles,
    hasPermission,
    hasRole,
    logout
  }
}
