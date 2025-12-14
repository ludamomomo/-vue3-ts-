import type { LoginResponse, UserInfo } from '@/types/user'

// 模拟用户数据库
const mockUsers: Record<string, LoginResponse> = {
  admin: {
    token: 'mock-token-admin-' + Date.now(),
    userInfo: {
      userId: '1',
      username: 'admin',
      roles: ['admin'],
      permissions: ['flow:create', 'flow:approve', 'dashboard:view']
    }
  },
  user: {
    token: 'mock-token-user-' + Date.now(),
    userInfo: {
      userId: '2',
      username: 'user',
      roles: ['user'],
      permissions: ['dashboard:view']
    }
  },
  manager: {
    token: 'mock-token-manager-' + Date.now(),
    userInfo: {
      userId: '3',
      username: 'manager',
      roles: ['manager'],
      permissions: ['flow:approve', 'dashboard:view']
    }
  }
}

// 模拟登录API
export const loginAPI = (username: string, password: string): Promise<LoginResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 简单的模拟验证：用户名和密码相同即可登录
      if (mockUsers[username] && password === username) {
        const response = mockUsers[username]
        // 每次登录生成新token
        response.token = `mock-token-${username}-${Date.now()}`
        resolve(response)
      } else {
        reject(new Error('用户名或密码错误'))
      }
    }, 500) // 模拟网络延迟
  })
}

// 模拟获取用户信息API
export const getUserInfoAPI = (token: string): Promise<UserInfo> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 从token中提取用户名
      const username = token.split('-')[2]
      if (!username) {
        reject(new Error('无效的token格式'))
        return
      }
      const user = mockUsers[username]
      if (user) {
        resolve(user.userInfo)
      } else {
        reject(new Error('无效的token'))
      }
    }, 300)
  })
}
