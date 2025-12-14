<template>
  <div class="page-container">
    <div class="header">
      <h1>审批流程</h1>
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
            <strong>你拥有审批流程的权限</strong>
            <p>权限码：flow:approve</p>
          </div>
        </div>
      </div>

      <div class="info-card">
        <h2>功能说明</h2>
        <ul>
          <li>此页面需要 <code>flow:approve</code> 权限才能访问</li>
          <li>管理员（admin）和经理（manager）拥有此权限</li>
          <li>普通用户（user）无法访问此页面</li>
          <li>可以审批待办的流程任务</li>
        </ul>
      </div>

      <div class="approval-card">
        <h2>待审批流程列表</h2>
        <div v-if="approvalList.length === 0" class="empty-state">
          <p>暂无待审批的流程</p>
        </div>
        <div v-else>
          <div class="approval-item" v-for="item in approvalList" :key="item.id">
            <div class="approval-header">
              <h3>{{ item.name }}</h3>
              <span :class="['status-badge', item.status]">{{ getStatusLabel(item.status) }}</span>
            </div>
            <p class="approval-desc">{{ item.description }}</p>
            <div class="approval-meta">
              <span>申请人：{{ item.applicant }}</span>
              <span>申请时间：{{ item.applyTime }}</span>
            </div>
            <div class="approval-actions" v-if="item.status === 'pending'">
              <button class="approve-btn" @click="handleApprove(item.id)">通过</button>
              <button class="reject-btn" @click="handleReject(item.id)">驳回</button>
            </div>
          </div>
        </div>
      </div>

      <div class="stats-card">
        <h2>审批统计</h2>
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-value">{{ getPendingCount }}</div>
            <div class="stat-label">待审批</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ getApprovedCount }}</div>
            <div class="stat-label">已通过</div>
          </div>
          <div class="stat-item">
            <div class="stat-value">{{ getRejectedCount }}</div>
            <div class="stat-label">已驳回</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { resetRouter } from '@/router'

const router = useRouter()
const userStore = useUserStore()

const userInfo = computed(() => userStore.getUserInfo())

interface ApprovalItem {
  id: number
  name: string
  description: string
  applicant: string
  applyTime: string
  status: 'pending' | 'approved' | 'rejected'
}

const approvalList = ref<ApprovalItem[]>([
  {
    id: 1,
    name: '项目立项申请',
    description: '申请启动新的产品研发项目，预算100万元',
    applicant: '张三',
    applyTime: '2024-01-15 10:30',
    status: 'pending'
  },
  {
    id: 2,
    name: '采购申请',
    description: '采购服务器设备一批，用于扩展生产环境',
    applicant: '李四',
    applyTime: '2024-01-14 14:20',
    status: 'pending'
  },
  {
    id: 3,
    name: '人员招聘申请',
    description: '申请招聘前端工程师2名、后端工程师3名',
    applicant: '王五',
    applyTime: '2024-01-13 09:15',
    status: 'approved'
  }
])

const getPendingCount = computed(() => {
  return approvalList.value.filter((item) => item.status === 'pending').length
})

const getApprovedCount = computed(() => {
  return approvalList.value.filter((item) => item.status === 'approved').length
})

const getRejectedCount = computed(() => {
  return approvalList.value.filter((item) => item.status === 'rejected').length
})

const getStatusLabel = (status: string) => {
  const map: Record<string, string> = {
    pending: '待审批',
    approved: '已通过',
    rejected: '已驳回'
  }
  return map[status] || status
}

const handleApprove = (id: number) => {
  const item = approvalList.value.find((item) => item.id === id)
  if (item) {
    item.status = 'approved'
    alert(`已通过审批：${item.name}`)
  }
}

const handleReject = (id: number) => {
  const item = approvalList.value.find((item) => item.id === id)
  if (item) {
    item.status = 'rejected'
    alert(`已驳回：${item.name}`)
  }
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

.info-card,
.approval-card,
.stats-card {
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.info-card h2,
.approval-card h2,
.stats-card h2 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 20px;
  border-bottom: 2px solid #667eea;
  padding-bottom: 10px;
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

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
}

.approval-item {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 6px;
  margin-bottom: 15px;
  border-left: 4px solid #667eea;
}

.approval-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.approval-header h3 {
  margin: 0;
  color: #333;
  font-size: 18px;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.pending {
  background: #fff7e6;
  color: #fa8c16;
}

.status-badge.approved {
  background: #f6ffed;
  color: #52c41a;
}

.status-badge.rejected {
  background: #fff1f0;
  color: #f5222d;
}

.approval-desc {
  color: #666;
  margin: 10px 0;
  line-height: 1.6;
}

.approval-meta {
  display: flex;
  gap: 20px;
  color: #999;
  font-size: 13px;
  margin-bottom: 15px;
}

.approval-actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.approve-btn,
.reject-btn {
  padding: 8px 20px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.3s;
}

.approve-btn {
  background: #52c41a;
  color: white;
}

.reject-btn {
  background: #f5222d;
  color: white;
}

.approve-btn:hover,
.reject-btn:hover {
  opacity: 0.8;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.stat-item {
  text-align: center;
  padding: 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  color: white;
}

.stat-value {
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
}
</style>
