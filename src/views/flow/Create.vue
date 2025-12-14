<template>
  <div class="page-container">
    <div class="header">
      <h1>创建流程</h1>
      <div class="user-info">
        <router-link to="/dashboard" class="back-btn">返回首页</router-link>
        <span>{{ userInfo?.username }}</span>
        <button @click="handleLogout">退出登录</button>
      </div>
    </div>

    <div class="content">
      <div class="permission-info">
        <div class="permission-badge">
          <span class="icon">✅</span>
          <div>
            <strong>你拥有创建流程的权限</strong>
            <p>权限码：flow:create</p>
          </div>
        </div>
      </div>

      <div class="form-card">
        <h2>创建新流程</h2>
        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label>流程名称：</label>
            <input v-model="formData.name" type="text" placeholder="请输入流程名称" required />
          </div>

          <div class="form-group">
            <label>流程描述：</label>
            <textarea
              v-model="formData.description"
              rows="4"
              placeholder="请输入流程描述"
              required
            ></textarea>
          </div>

          <div class="form-group">
            <label>流程类型：</label>
            <select v-model="formData.type" required>
              <option value="">请选择流程类型</option>
              <option value="approval">审批流程</option>
              <option value="workflow">工作流程</option>
              <option value="custom">自定义流程</option>
            </select>
          </div>

          <div class="form-actions">
            <button type="submit" class="submit-btn">提交创建</button>
            <button type="button" class="reset-btn" @click="handleReset">重置</button>
          </div>
        </form>
      </div>

      <div class="info-card">
        <h2>功能说明</h2>
        <ul>
          <li>此页面需要 <code>flow:create</code> 权限才能访问</li>
          <li>只有管理员（admin）拥有此权限</li>
          <li>普通用户（user）和经理（manager）无法访问此页面</li>
          <li>创建的流程数据会显示在下方列表中</li>
        </ul>
      </div>

      <div class="list-card" v-if="flowList.length > 0">
        <h2>已创建的流程</h2>
        <div class="flow-item" v-for="item in flowList" :key="item.id">
          <div class="flow-header">
            <h3>{{ item.name }}</h3>
            <span class="flow-type">{{ getTypeLabel(item.type) }}</span>
          </div>
          <p class="flow-desc">{{ item.description }}</p>
          <div class="flow-meta">
            <span>创建人：{{ item.creator }}</span>
            <span>创建时间：{{ item.createTime }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { resetRouter } from '@/router'

const router = useRouter()
const userStore = useUserStore()

const userInfo = computed(() => userStore.getUserInfo())

const formData = reactive({
  name: '',
  description: '',
  type: ''
})

interface FlowItem {
  id: number
  name: string
  description: string
  type: string
  creator: string
  createTime: string
}

const flowList = ref<FlowItem[]>([])

const getTypeLabel = (type: string) => {
  const map: Record<string, string> = {
    approval: '审批流程',
    workflow: '工作流程',
    custom: '自定义流程'
  }
  return map[type] || type
}

const handleSubmit = () => {
  const newFlow: FlowItem = {
    id: Date.now(),
    name: formData.name,
    description: formData.description,
    type: formData.type,
    creator: userInfo.value?.username || '',
    createTime: new Date().toLocaleString()
  }

  flowList.value.unshift(newFlow)
  alert('流程创建成功！')
  handleReset()
}

const handleReset = () => {
  formData.name = ''
  formData.description = ''
  formData.type = ''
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

.back-btn {
  padding: 8px 16px;
  background: #667eea;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  transition: opacity 0.3s;
}

.back-btn:hover {
  opacity: 0.8;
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

.permission-info {
  background: #e6f7ff;
  border: 1px solid #91d5ff;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.permission-badge {
  display: flex;
  align-items: center;
  gap: 15px;
}

.permission-badge .icon {
  font-size: 32px;
}

.permission-badge strong {
  color: #1890ff;
  display: block;
  margin-bottom: 5px;
}

.permission-badge p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.form-card,
.info-card,
.list-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.form-card h2,
.info-card h2,
.list-card h2 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 20px;
  border-bottom: 2px solid #667eea;
  padding-bottom: 10px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
}

.form-actions {
  display: flex;
  gap: 15px;
  margin-top: 30px;
}

.submit-btn,
.reset-btn {
  padding: 10px 24px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.3s;
}

.submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.reset-btn {
  background: #f0f0f0;
  color: #666;
}

.submit-btn:hover,
.reset-btn:hover {
  opacity: 0.8;
}

.info-card ul {
  margin: 0;
  padding-left: 20px;
}

.info-card li {
  margin-bottom: 10px;
  color: #666;
  line-height: 1.6;
}

.info-card code {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 3px;
  color: #667eea;
  font-family: monospace;
}

.flow-item {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 6px;
  margin-bottom: 15px;
  border-left: 4px solid #667eea;
}

.flow-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.flow-header h3 {
  margin: 0;
  color: #333;
  font-size: 18px;
}

.flow-type {
  background: #667eea;
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
}

.flow-desc {
  color: #666;
  margin: 10px 0;
  line-height: 1.6;
}

.flow-meta {
  display: flex;
  gap: 20px;
  color: #999;
  font-size: 13px;
}
</style>
