# 快速启动指南

## 当前状态 ✅

- **开发服务器**: 运行中
- **访问地址**: http://localhost:5176
- **所有文件**: 已创建
- **TypeScript**: 无错误

## 立即开始测试

### 1️⃣ 打开浏览器访问

```
http://localhost:5176
```

**你应该看到:** 一个紫色渐变背景的登录页面

![登录页面预览]
- 标题: "权限拦截系统 - 登录"
- 用户名输入框
- 密码输入框
- 登录按钮
- 测试账号说明卡片

### 2️⃣ 测试完整权限（管理员）

**步骤:**
1. 用户名输入: `admin`
2. 密码输入: `admin`
3. 点击"登录"按钮

**预期结果:**
- ✅ 登录成功，跳转到数据看板
- ✅ 右上角显示 "欢迎，admin"
- ✅ 可以看到用户信息卡片
- ✅ 权限列表显示: `flow:create`, `flow:approve`, `dashboard:view`
- ✅ "创建流程"按钮可点击（蓝紫色）
- ✅ "审批流程"按钮可点击（蓝紫色）

**操作测试:**
```
点击"创建流程" → 成功进入创建页面 ✅
点击"审批流程" → 成功进入审批页面 ✅
```

### 3️⃣ 测试受限权限（普通用户）

**步骤:**
1. 点击"退出登录"
2. 用户名输入: `user`
3. 密码输入: `user`
4. 点击"登录"

**预期结果:**
- ✅ 登录成功，跳转到数据看板
- ✅ 权限列表只显示: `dashboard:view`
- ⚠️ "创建流程"显示为灰色（🔒 无权限）
- ⚠️ "审批流程"显示为灰色（🔒 无权限）

**权限拦截测试:**
```
手动在地址栏输入: http://localhost:5176/flow/create
→ 自动跳转到403页面 ✅
→ 显示"无权限访问" ✅
→ 显示当前用户权限信息 ✅
```

### 4️⃣ 测试部分权限（经理）

**步骤:**
1. 点击"切换账号"
2. 用户名输入: `manager`
3. 密码输入: `manager`
4. 点击"登录"

**预期结果:**
- ✅ 权限列表显示: `flow:approve`, `dashboard:view`
- ✅ "审批流程"可点击
- ⚠️ "创建流程"显示为灰色
- ✅ 可以进入审批页面查看和处理待审批流程
- ⚠️ 访问创建页面会被拦截到403

---

## 所有测试场景

### ✅ 场景1: 未登录访问保护页面
```bash
# 清除浏览器缓存或无痕模式
访问: http://localhost:5176/dashboard
结果: 自动跳转到 /login?redirect=/dashboard
登录后: 自动跳转回 /dashboard
```

### ✅ 场景2: 权限不足访问
```bash
用户: user/user
访问: http://localhost:5176/flow/create
结果: 跳转到 /403 显示无权限
```

### ✅ 场景3: 刷新页面保持登录
```bash
用户: admin/admin 登录
刷新页面 (F5)
结果: 仍然保持登录状态，权限正常
```

### ✅ 场景4: 权限切换
```bash
1. user/user 登录 → 无法访问创建页面
2. 退出登录
3. admin/admin 登录 → 可以访问创建页面
结果: 路由正确重新加载
```

---

## 功能演示

### 📊 数据看板 (/dashboard)
- 显示当前用户信息
- 显示用户权限列表
- 功能导航卡片
- 权限说明

### ✏️ 创建流程 (/flow/create)
**需要权限:** `flow:create`
- 流程名称输入
- 流程描述输入
- 流程类型选择
- 提交创建
- 显示已创建流程列表

### ✅ 审批流程 (/flow/approve)
**需要权限:** `flow:approve`
- 待审批流程列表
- 通过/驳回操作
- 审批统计
- 实时状态更新

### 🔒 403无权限 (/403)
- 显示当前用户信息
- 显示拥有的权限
- 可能的原因说明
- 返回首页或切换账号

---

## 如果看到白屏

### 检查清单:

1. **打开浏览器开发者工具** (F12)
   - 查看 Console 标签
   - 应该看到: "Main.ts loaded" 和 "App mounted successfully"

2. **查看 Network 标签**
   - 确认所有资源加载成功
   - 特别检查 main.ts 是否加载

3. **检查 URL**
   - 确认访问的是 http://localhost:5176
   - 不是 5173、5174 或 5175

4. **清除缓存**
   ```
   Ctrl + Shift + Delete → 清除缓存
   或者
   Ctrl + F5 硬刷新
   ```

---

## 测试账号速查

| 账号 | 密码 | 角色 | 权限 |
|------|------|------|------|
| admin | admin | 管理员 | ✅ 创建流程<br>✅ 审批流程<br>✅ 查看看板 |
| user | user | 普通用户 | ✅ 查看看板 |
| manager | manager | 经理 | ✅ 审批流程<br>✅ 查看看板 |

---

## 验证权限拦截是否正常

### 手动测试命令:

在浏览器控制台 (F12 → Console) 输入:

```javascript
// 1. 查看当前用户信息
console.log(JSON.parse(localStorage.getItem('userInfo')))

// 2. 查看当前token
console.log(localStorage.getItem('token'))

// 3. 清除登录状态
localStorage.clear()
location.reload()

// 4. 检查路由
console.log(window.location.pathname)
```

---

## 常见问题

### Q: 点击登录没反应
A:
1. 检查用户名和密码是否相同（admin/admin）
2. 打开控制台查看是否有错误
3. 确认网络请求是否成功

### Q: 登录后一直停在登录页
A:
1. 清除 localStorage: `localStorage.clear()`
2. 刷新页面
3. 检查路由守卫是否正常

### Q: 无法访问任何页面
A:
1. 检查是否有token: `localStorage.getItem('token')`
2. 清除缓存重新登录
3. 查看控制台错误信息

---

## 项目文件结构验证

所有必需文件已创建 ✅

```
src/
├── api/
│   └── auth.ts              ✅ 模拟登录API
├── router/
│   ├── index.ts             ✅ 路由实例
│   ├── constantRoutes.ts    ✅ 常驻路由
│   ├── asyncRoutes.ts       ✅ 动态路由
│   └── permission.ts        ✅ 路由守卫
├── stores/
│   └── user.ts              ✅ 用户状态管理
├── types/
│   ├── user.ts              ✅ 用户类型
│   └── router.ts            ✅ 路由类型
├── views/
│   ├── Login.vue            ✅ 登录页
│   ├── Dashboard.vue        ✅ 数据看板
│   ├── 403.vue              ✅ 无权限页
│   └── flow/
│       ├── Create.vue       ✅ 创建流程
│       └── Approve.vue      ✅ 审批流程
├── App.vue                  ✅ 根组件
└── main.ts                  ✅ 入口文件
```

---

## 成功标志

如果你能完成以下操作，说明系统运行正常：

- [x] 访问 http://localhost:5176 看到登录页
- [x] 使用 admin/admin 登录成功
- [x] 在数据看板看到完整权限信息
- [x] 点击"创建流程"成功进入
- [x] 点击"审批流程"成功进入
- [x] 退出后使用 user/user 登录
- [x] "创建流程"和"审批流程"显示为灰色
- [x] 手动访问 /flow/create 被拦截到403
- [x] 在403页面看到当前用户权限

全部完成 = 权限拦截系统运行完美！🎉

---

**遇到问题?** 查看 TROUBLESHOOTING.md 获取详细故障排除指南。
