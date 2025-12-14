# Vue3 + TypeScript 权限拦截系统

## 项目简介

这是一个基于 Vue3 + TypeScript 的权限拦截示例项目，实现了完整的路由权限控制、动态路由加载、用户权限管理等功能。

## 功能特性

- ✅ 用户登录与权限验证
- ✅ 动态路由加载
- ✅ 路由权限拦截
- ✅ 权限码控制页面访问
- ✅ 403 无权限提示页面
- ✅ 用户信息持久化存储
- ✅ 权限变化时重新加载路由

## 技术栈

- **Vue 3.5** - 渐进式 JavaScript 框架
- **TypeScript** - JavaScript 的超集
- **Vue Router 4** - Vue.js 官方路由管理器
- **Vite** - 下一代前端构建工具

## 项目结构

```
src/
├── api/                    # API 接口
│   └── auth.ts            # 登录认证接口（模拟）
├── router/                 # 路由配置
│   ├── index.ts           # 路由实例
│   ├── constantRoutes.ts  # 常驻路由
│   ├── asyncRoutes.ts     # 动态路由
│   └── permission.ts      # 路由守卫
├── stores/                 # 状态管理
│   └── user.ts            # 用户状态管理
├── types/                  # TypeScript 类型定义
│   ├── user.ts            # 用户相关类型
│   └── router.ts          # 路由相关类型
├── views/                  # 页面组件
│   ├── Login.vue          # 登录页
│   ├── Dashboard.vue      # 数据看板
│   ├── 403.vue            # 无权限页面
│   └── flow/              # 流程管理
│       ├── Create.vue     # 创建流程
│       └── Approve.vue    # 审批流程
├── App.vue                 # 根组件
└── main.ts                 # 入口文件
```

## 权限模型设计

### 1. 权限数据结构

后端返回的用户权限信息：

```typescript
{
  "userId": "1",
  "username": "admin",
  "roles": ["admin"],
  "permissions": ["flow:create", "flow:approve", "dashboard:view"]
}
```

### 2. 路由元信息配置

每个路由通过 `meta.permissions` 字段指定所需权限：

```typescript
{
  path: '/dashboard',
  name: 'Dashboard',
  component: () => import('@/views/Dashboard.vue'),
  meta: {
    title: '数据看板',
    permissions: ['dashboard:view'],  // 所需权限
    requiresAuth: true
  }
}
```

### 3. 动态路由注册

- 初始只加载常驻路由（登录页、403页等）
- 登录成功后，根据用户权限动态添加路由
- 权限变化时，重置并重新加载路由

### 4. 路由守卫控制

通过 `router.beforeEach` 全局守卫拦截路由跳转：

```typescript
router.beforeEach((to, from, next) => {
  // 1. 检查登录状态
  // 2. 动态添加路由
  // 3. 验证访问权限
  // 4. 无权限跳转到403页面
})
```

## 测试账号

项目提供了三个测试账号，用户名和密码相同：

### 管理员（admin/admin）
- **角色**: admin
- **权限**:
  - `flow:create` - 创建流程
  - `flow:approve` - 审批流程
  - `dashboard:view` - 查看数据看板
- **可访问页面**: 所有页面

### 普通用户（user/user）
- **角色**: user
- **权限**:
  - `dashboard:view` - 查看数据看板
- **可访问页面**: 仅数据看板
- **无法访问**: 创建流程、审批流程

### 经理（manager/manager）
- **角色**: manager
- **权限**:
  - `flow:approve` - 审批流程
  - `dashboard:view` - 查看数据看板
- **可访问页面**: 数据看板、审批流程
- **无法访问**: 创建流程

## 运行项目

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

### 类型检查

```bash
npm run type-check
```

## 测试示例

### 示例 1：管理员访问所有页面

1. 使用 `admin/admin` 登录
2. 登录成功后自动跳转到数据看板
3. 可以看到所有功能导航（创建流程、审批流程）
4. 点击"创建流程"可以正常访问
5. 点击"审批流程"可以正常访问

**预期结果**: ✅ 所有页面均可正常访问

### 示例 2：普通用户访问受限页面

1. 使用 `user/user` 登录
2. 登录成功后跳转到数据看板
3. 在数据看板中，"创建流程"和"审批流程"显示为灰色（无权限）
4. 手动访问 `/flow/create`
5. 系统拦截并跳转到 403 页面
6. 403 页面显示当前用户信息和权限列表

**预期结果**: ✅ 无权限页面被拦截，跳转到 403

### 示例 3：经理访问审批页面

1. 使用 `manager/manager` 登录
2. 登录成功后跳转到数据看板
3. 可以看到"审批流程"功能（有权限）
4. "创建流程"显示为灰色（无权限）
5. 点击"审批流程"可以正常访问
6. 手动访问 `/flow/create` 会被拦截到 403

**预期结果**: ✅ 有权限页面正常访问，无权限页面被拦截

### 示例 4：权限变化后重新登录

1. 使用 `user/user` 登录（只有 dashboard:view 权限）
2. 尝试访问 `/flow/create` 被拦截
3. 退出登录
4. 使用 `admin/admin` 重新登录
5. 现在可以访问 `/flow/create`

**预期结果**: ✅ 权限变化后，路由正确重新加载

### 示例 5：未登录访问受保护页面

1. 清除浏览器缓存或使用无痕模式
2. 直接访问 `/dashboard` 或 `/flow/create`
3. 系统自动跳转到登录页
4. 登录后自动跳转回原目标页面（如果有权限）

**预期结果**: ✅ 未登录自动跳转到登录页，登录后返回目标页面

## 核心功能验证

### ✅ 用户权限存储
- localStorage 持久化存储 token 和用户信息
- 刷新页面后权限信息不丢失

### ✅ 动态路由加载
- 登录时根据权限动态添加路由
- 不同权限用户看到的路由不同

### ✅ 路由权限拦截
- 访问无权限页面自动跳转到 403
- 路由守卫正确验证权限

### ✅ 权限变化处理
- 退出登录清空动态路由
- 重新登录重新加载路由

## 关键代码位置

- **路由权限过滤**: `src/router/index.ts:33` (filterRoutesByPermission 函数)
- **动态路由注册**: `src/router/index.ts:60` (setupDynamicRoutes 函数)
- **路由守卫**: `src/router/permission.ts:8` (beforeEach 守卫)
- **用户权限管理**: `src/stores/user.ts`
- **模拟登录 API**: `src/api/auth.ts`

## 扩展功能建议

1. **接口权限控制**: 在 API 请求中添加 token，后端验证权限
2. **按钮级权限**: 使用自定义指令 `v-permission` 控制按钮显示
3. **权限缓存**: 使用 Pinia 进行更完善的状态管理
4. **权限刷新**: 定时检查权限变化，动态更新路由
5. **权限日志**: 记录权限验证日志，便于调试

## 常见问题

### Q: 为什么刷新页面后会闪一下登录页？
A: 这是因为路由守卫在检查权限和动态添加路由时需要时间。可以通过添加 loading 状态优化用户体验。

### Q: 如何添加新的权限页面？
A: 在 `src/router/asyncRoutes.ts` 中添加新路由，并设置 `meta.permissions` 字段即可。

### Q: 如何修改测试账号的权限？
A: 修改 `src/api/auth.ts` 中的 `mockUsers` 对象，调整对应账号的 `permissions` 数组。

## 总结

这个权限拦截系统完整实现了：
- 基于权限码的路由控制
- 动态路由加载机制
- 完善的权限验证流程
- 友好的无权限提示

适合作为企业级 Vue3 项目的权限管理基础框架。
