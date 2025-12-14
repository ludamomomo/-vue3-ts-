# 故障排除指南

## 当前状态
- 服务器: ✅ 运行中 (http://localhost:5176)
- 类型检查: ✅ 通过
- 编译: ✅ 无错误

## 如果看到白屏

### 1. 检查浏览器控制台 (F12)

**应该看到的日志:**
```
Main.ts loaded
App mounted successfully
```

**常见错误及解决方法:**

#### 错误: "Failed to fetch dynamically imported module"
**解决:**
- 清除浏览器缓存 (Ctrl+Shift+Delete)
- 硬刷新页面 (Ctrl+F5)
- 重启开发服务器

#### 错误: "Cannot find module '@/...'  "
**解决:**
- 重启VS Code
- 删除 node_modules 和 package-lock.json
- 运行 `npm install`

#### 没有任何日志输出
**解决:**
- 确认访问的是正确的端口 (5176)
- 检查 index.html 是否正确加载
- 查看 Network 标签，确认 main.ts 是否加载

### 2. 检查端口占用

如果端口号一直在变化：
```bash
# Windows - 查找占用端口的进程
netstat -ano | findstr :5173
netstat -ano | findstr :5174

# 关闭占用端口的进程
taskkill /PID <进程ID> /F
```

### 3. 完全重启

```bash
# 1. 停止所有开发服务器 (Ctrl+C)
# 2. 清理并重新安装
npm install
# 3. 重新启动
npm run dev
```

## 测试清单

访问 http://localhost:5176 后：

- [ ] 看到登录页面
- [ ] 输入 admin/admin 能登录
- [ ] 登录后跳转到数据看板
- [ ] 可以看到"创建流程"和"审批流程"按钮
- [ ] 点击按钮能正常跳转

## 各浏览器测试

推荐使用 Chrome 或 Edge 测试：
- ✅ Chrome/Edge: 完全支持
- ✅ Firefox: 完全支持
- ⚠️ Safari: 可能需要配置
- ❌ IE: 不支持

## 常见问题

### Q: 页面一直在加载
A:
1. 检查路由守卫是否陷入循环
2. 打开控制台查看是否有 401/403 错误
3. 清除 localStorage: `localStorage.clear()`

### Q: 登录后跳转到403
A:
1. 检查用户权限是否正确
2. 打开控制台查看用户信息: `localStorage.getItem('userInfo')`
3. 确认路由配置中的权限码正确

### Q: 样式显示异常
A:
1. 检查 CSS 是否加载
2. 确认没有全局样式冲突
3. 尝试硬刷新 (Ctrl+F5)

## 手动验证

如果仍然有问题，在浏览器控制台运行：

```javascript
// 检查 Vue 应用
console.log(document.getElementById('app'))

// 检查路由
console.log(window.location.pathname)

// 检查 localStorage
console.log(localStorage.getItem('token'))
console.log(localStorage.getItem('userInfo'))

// 清除缓存
localStorage.clear()
location.reload()
```

## 联系信息

如果以上方法都无法解决，请提供：
1. 浏览器控制台的完整错误信息
2. Network 标签中失败的请求
3. 浏览器版本和操作系统
