<template>
  <div class="page-container">
    <div class="header">
      <h1>数据看板</h1>
      <div class="user-info">
        <span>欢迎，{{ userInfo?.username }}</span>
        <button @click="handleLogout">退出登录</button>
      </div>
    </div>

    <div class="content">
      <div class="info-card">
        <h2>当前用户信息</h2>
        <div class="info-item">
          <strong>用户ID：</strong>{{ userInfo?.userId }}
        </div>
        <div class="info-item">
          <strong>用户名：</strong>{{ userInfo?.username }}
        </div>
        <div class="info-item">
          <strong>角色：</strong>{{ userInfo?.roles.join(', ') }}
        </div>
        <div class="info-item">
          <strong>权限列表：</strong>
          <div class="permissions">
            <span v-for="permission in userInfo?.permissions" :key="permission" class="permission-tag">
              {{ permission }}
            </span>
          </div>
        </div>
      </div>

      <div class="nav-card">
        <h2>功能导航</h2>
        <div class="nav-links">
          <router-link v-if="hasPermission('flow:create')" to="/flow/create" class="nav-link">
            <span class="icon">✏️</span>
            <span>创建流程</span>
          </router-link>
          <router-link v-if="hasPermission('flow:approve')" to="/flow/approve" class="nav-link">
            <span class="icon">✅</span>
            <span>审批流程</span>
          </router-link>
          <div v-if="!hasPermission('flow:create')" class="nav-link disabled">
            <span class="icon">🔒</span>
            <span>创建流程（无权限）</span>
          </div>
          <div v-if="!hasPermission('flow:approve')" class="nav-link disabled">
            <span class="icon">🔒</span>
            <span>审批流程（无权限）</span>
          </div>
        </div>
      </div>

      <div class="stats-card">
        <h2>权限说明</h2>
        <div class="stat-item">
          <div class="stat-label">dashboard:view</div>
          <div class="stat-desc">查看数据看板的权限（当前页面）</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">flow:create</div>
          <div class="stat-desc">创建流程的权限</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">flow:approve</div>
          <div class="stat-desc">审批流程的权限</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { resetRouter } from '@/router'

const router = useRouter()
const userStore = useUserStore()

const userInfo = computed(() => userStore.getUserInfo())

const hasPermission = (permission: string) => {
  return userStore.hasPermission(permission)
}

const handleLogout = () => {
  userStore.logout()
  resetRouter()
  router.push('/login')
}
</script>

<style scoped>
.page-container {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  background: white;
  padding: 20px 40px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header h1 {
  margin: 0;
  color: #333;
  font-size: 24px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.user-info span {
  color: #666;
}

.user-info button {
  padding: 8px 16px;
  background: #ff4d4f;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: opacity 0.3s;
}

.user-info button:hover {
  opacity: 0.8;
}

.content {
  padding: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.info-card,
.nav-card,
.stats-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.info-card h2,
.nav-card h2,
.stats-card h2 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 20px;
  border-bottom: 2px solid #667eea;
  padding-bottom: 10px;
}

.info-item {
  margin-bottom: 15px;
  color: #666;
  font-size: 14px;
}

.info-item strong {
  color: #333;
  margin-right: 10px;
}

.permissions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
}

.permission-tag {
  background: #667eea;
  color: white;
  padding: 5px 12px;
  border-radius: 4px;
  font-size: 13px;
}

.nav-links {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 15px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: transform 0.3s, box-shadow 0.3s;
}

.nav-link:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.nav-link.disabled {
  background: #ccc;
  cursor: not-allowed;
  opacity: 0.6;
}

.nav-link .icon {
  font-size: 24px;
}

.stat-item {
  margin-bottom: 15px;
  padding: 15px;
  background: #f9f9f9;
  border-radius: 6px;
  border-left: 4px solid #667eea;
}

.stat-label {
  font-weight: bold;
  color: #667eea;
  margin-bottom: 5px;
}

.stat-desc {
  color: #666;
  font-size: 14px;
}
</style>
