// 用户权限类型定义
export interface UserInfo {
  userId: string
  username: string
  roles: string[]
  permissions: string[]
}

// 登录响应类型
export interface LoginResponse {
  token: string
  userInfo: UserInfo
}
