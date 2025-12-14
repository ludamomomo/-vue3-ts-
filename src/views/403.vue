<template>
  <div class="forbidden-container">
    <div class="forbidden-content">
      <div class="icon">🔒</div>
      <h1>403</h1>
      <h2>无权限访问</h2>
      <p class="message">抱歉，您没有权限访问此页面</p>

      <div class="info-box" v-if="userInfo">
        <h3>当前登录信息</h3>
        <div class="info-item">
          <strong>用户名：</strong>{{ userInfo.username }}
        </div>
        <div class="info-item">
          <strong>角色：</strong>{{ userInfo.roles.join(', ') }}
        </div>
        <div class="info-item">
          <strong>拥有的权限：</strong>
          <div class="permissions">
            <span v-for="permission in userInfo.permissions" :key="permission" class="permission-tag">
              {{ permission }}
            </span>
          </div>
        </div>
      </div>

      <div class="tips">
        <p>可能的原因：</p>
        <ul>
          <li>您的账号没有访问该页面的权限</li>
          <li>该功能需要特定的权限码</li>
          <li>您的权限已过期或被修改</li>
        </ul>
      </div>

      <div class="actions">
        <button v-if="userInfo" @click="goBack" class="btn-primary">返回首页</button>
        <button v-else @click="goLogin" class="btn-primary">去登录</button>
        <button @click="switchAccount" class="btn-secondary">切换账号</button>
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

const goBack = () => {
  router.push('/dashboard')
}

const goLogin = () => {
  router.push('/login')
}

const switchAccount = () => {
  userStore.logout()
  resetRouter()
  router.push('/login')
}
</script>

<style scoped>
.forbidden-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.forbidden-content {
  background: white;
  padding: 50px;
  border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  max-width: 600px;
  width: 100%;
  text-align: center;
}

.icon {
  font-size: 80px;
  margin-bottom: 20px;
}

h1 {
  font-size: 72px;
  margin: 0;
  color: #ff4d4f;
  font-weight: bold;
}

h2 {
  font-size: 32px;
  margin: 10px 0 20px 0;
  color: #333;
}

.message {
  font-size: 16px;
  color: #666;
  margin-bottom: 30px;
}

.info-box {
  background: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  text-align: left;
  margin-bottom: 30px;
}

.info-box h3 {
  margin: 0 0 15px 0;
  color: #333;
  font-size: 18px;
  text-align: center;
}

.info-item {
  margin-bottom: 12px;
  color: #666;
  font-size: 14px;
}

.info-item strong {
  color: #333;
  margin-right: 8px;
}

.permissions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.permission-tag {
  background: #667eea;
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
}

.tips {
  text-align: left;
  background: #fff7e6;
  border: 1px solid #ffd591;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 30px;
}

.tips p {
  margin: 0 0 10px 0;
  color: #fa8c16;
  font-weight: bold;
}

.tips ul {
  margin: 0;
  padding-left: 20px;
}

.tips li {
  margin-bottom: 8px;
  color: #666;
  line-height: 1.6;
}

.actions {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.btn-primary,
.btn-secondary {
  padding: 12px 30px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: opacity 0.3s;
}

.btn-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.btn-secondary {
  background: #f0f0f0;
  color: #666;
}

.btn-primary:hover,
.btn-secondary:hover {
  opacity: 0.8;
}
</style>
