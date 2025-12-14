<template>
  <div class="login-container">
    <div class="login-box">
      <h1>权限拦截系统 - 登录</h1>

      <div class="form-group">
        <label>用户名：</label>
        <input
          v-model="formData.username"
          type="text"
          placeholder="请输入用户名"
          @keyup.enter="handleLogin"
        />
      </div>

      <div class="form-group">
        <label>密码：</label>
        <input
          v-model="formData.password"
          type="password"
          placeholder="请输入密码"
          @keyup.enter="handleLogin"
        />
      </div>

      <button class="login-btn" @click="handleLogin" :disabled="loading">
        {{ loading ? '登录中...' : '登录' }}
      </button>

      <div v-if="errorMsg" class="error-msg">{{ errorMsg }}</div>

      <div class="tips">
        <h3>测试账号说明：</h3>
        <div class="tip-item">
          <strong>管理员（admin/admin）</strong>
          <p>权限：flow:create, flow:approve, dashboard:view</p>
        </div>
        <div class="tip-item">
          <strong>普通用户（user/user）</strong>
          <p>权限：dashboard:view</p>
        </div>
        <div class="tip-item">
          <strong>经理（manager/manager）</strong>
          <p>权限：flow:approve, dashboard:view</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { loginAPI } from '@/api/auth'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const formData = reactive({
  username: '',
  password: ''
})

const loading = ref(false)
const errorMsg = ref('')

const handleLogin = async () => {
  if (!formData.username || !formData.password) {
    errorMsg.value = '请输入用户名和密码'
    return
  }

  loading.value = true
  errorMsg.value = ''

  try {
    const response = await loginAPI(formData.username, formData.password)

    // 保存token和用户信息
    userStore.setToken(response.token)
    userStore.setUserInfo(response.userInfo)

    // 登录成功，跳转到目标页面或首页
    const redirect = (route.query.redirect as string) || '/dashboard'
    router.push(redirect)
  } catch (error: any) {
    errorMsg.value = error.message || '登录失败'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-box {
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  width: 400px;
  max-width: 90%;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 24px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #555;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
  box-sizing: border-box;
  transition: border-color 0.3s;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
}

.login-btn {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  cursor: pointer;
  transition: opacity 0.3s;
}

.login-btn:hover:not(:disabled) {
  opacity: 0.9;
}

.login-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-msg {
  margin-top: 15px;
  padding: 10px;
  background: #fee;
  color: #c33;
  border-radius: 5px;
  text-align: center;
  font-size: 14px;
}

.tips {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.tips h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 15px;
}

.tip-item {
  margin-bottom: 15px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 5px;
}

.tip-item strong {
  color: #667eea;
  display: block;
  margin-bottom: 5px;
}

.tip-item p {
  margin: 0;
  color: #666;
  font-size: 13px;
}
</style>
