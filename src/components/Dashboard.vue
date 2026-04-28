<template>
  <div class="dashboard-container">
    <div class="dashboard-header">
      <h1>欢迎回来，{{ currentUser.username }}！</h1>
      <button @click="handleLogout" class="btn-secondary">
        退出登录
      </button>
    </div>
    
    <div class="dashboard-content">
      <div class="info-card">
        <h3>用户信息</h3>
        <div class="info-item">
          <span class="info-label">用户名：</span>
          <span class="info-value">{{ currentUser.username }}</span>
        </div>
        <div class="info-item">
          <span class="info-label">邮箱：</span>
          <span class="info-value">{{ currentUser.email }}</span>
        </div>
        <div class="info-item" v-if="currentUser.lastLogin">
          <span class="info-label">上次登录：</span>
          <span class="info-value">{{ formattedLastLogin }}</span>
        </div>
      </div>

      <div class="info-card">
        <h3>功能说明</h3>
        <div class="feature-list">
          <div class="feature-item">
            <div class="feature-icon">🔐</div>
            <div class="feature-text">
              <h4>安全登录</h4>
              <p>采用密码哈希存储和登录失败锁定机制</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">💾</div>
            <div class="feature-text">
              <h4>数据存储</h4>
              <p>使用localStorage模拟Redis进行数据持久化</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🎨</div>
            <div class="feature-text">
              <h4>响应式设计</h4>
              <p>适配不同屏幕尺寸，提供优秀的用户体验</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import userService from '../utils/userService'

const router = useRouter()

const currentUser = ref(null)

const formattedLastLogin = computed(() => {
  if (!currentUser.value || !currentUser.value.lastLogin) return '-'
  const date = new Date(currentUser.value.lastLogin)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
})

onMounted(() => {
  const user = userService.getCurrentUser()
  if (user) {
    currentUser.value = user
  }
})

const handleLogout = async () => {
  await userService.logout()
  router.push('/login')
}
</script>

<style scoped>
.dashboard-container {
  width: 100%;
  max-width: 900px;
  padding: 20px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding: 20px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.dashboard-header h1 {
  margin: 0;
  font-size: 24px;
  color: #333;
}

.btn-secondary {
  padding: 10px 20px;
  background: white;
  color: #667eea;
  border: 2px solid #667eea;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-secondary:hover {
  background: #667eea;
  color: white;
}

.dashboard-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 768px) {
  .dashboard-content {
    grid-template-columns: 1fr;
  }
}

.info-card {
  background: white;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.info-card h3 {
  margin: 0 0 20px 0;
  font-size: 18px;
  color: #333;
  padding-bottom: 10px;
  border-bottom: 2px solid #e1e5e9;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 14px;
  color: #666;
  font-weight: 600;
}

.info-value {
  font-size: 14px;
  color: #333;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.feature-item {
  display: flex;
  gap: 15px;
  padding: 15px;
  background: #f8fafc;
  border-radius: 12px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.feature-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 50px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.feature-text h4 {
  margin: 0 0 5px 0;
  font-size: 16px;
  color: #333;
}

.feature-text p {
  margin: 0;
  font-size: 13px;
  color: #666;
  line-height: 1.5;
}
</style>
