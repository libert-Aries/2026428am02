<template>
  <div class="register-page">
    <StarField />
    
    <div 
      class="parallax-container"
      @mousemove="handleParallax"
      ref="containerRef"
    >
      <div 
        class="auth-card"
        :style="cardStyle"
      >
        <div class="auth-header">
          <div class="logo">
            <div class="logo-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
            </div>
          </div>
          <h2>创建账户</h2>
          <p>加入我们，开始探索无限可能</p>
        </div>
        
        <form @submit.prevent="handleRegister" class="auth-form">
          <div class="form-group">
            <label for="username">
              <span class="label-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              用户名
            </label>
            <input
              id="username"
              v-model="formData.username"
              type="text"
              placeholder="以字母开头，3-20个字符（字母、数字、下划线）"
              :class="{ 'is-invalid': errors.username }"
              @input="clearError('username')"
            />
            <span v-if="errors.username" class="error-message">{{ errors.username }}</span>
          </div>

          <div class="form-group">
            <label for="email">
              <span class="label-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </span>
              邮箱
            </label>
            <input
              id="email"
              v-model="formData.email"
              type="email"
              placeholder="请输入邮箱地址"
              :class="{ 'is-invalid': errors.email }"
              @input="clearError('email')"
            />
            <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
          </div>

          <div class="form-group">
            <label for="password">
              <span class="label-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              密码
            </label>
            <div class="password-input-container">
              <input
                id="password"
                v-model="formData.password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="包含字母和数字，至少6个字符"
                :class="{ 'is-invalid': errors.password }"
                @input="clearError('password')"
              />
              <button
                type="button"
                class="toggle-password"
                @click="showPassword = !showPassword"
              >
                <svg v-if="showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
            <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
            
            <div class="password-strength" v-if="formData.password">
              <div class="strength-bar" :class="strengthClass"></div>
              <span class="strength-text">{{ strengthText }}</span>
            </div>
          </div>

          <div class="form-group">
            <label for="confirmPassword">
              <span class="label-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  <polyline points="9 15 12 18 15 15" />
                </svg>
              </span>
              确认密码
            </label>
            <div class="password-input-container">
              <input
                id="confirmPassword"
                v-model="formData.confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                placeholder="请再次输入密码"
                :class="{ 'is-invalid': errors.confirmPassword }"
                @input="clearError('confirmPassword')"
              />
              <button
                type="button"
                class="toggle-password"
                @click="showConfirmPassword = !showConfirmPassword"
              >
                <svg v-if="showConfirmPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>
            <span v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</span>
          </div>

          <div class="terms">
            <label class="checkbox-container">
              <input type="checkbox" v-model="agreeTerms" />
              <span class="checkmark"></span>
              我已阅读并同意 <a href="#">服务条款</a> 和 <a href="#">隐私政策</a>
            </label>
          </div>

          <div v-if="generalError" class="general-error">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            {{ generalError }}
          </div>

          <div v-if="successMessage" class="success-message">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="9 12 11 14 15 10" />
            </svg>
            {{ successMessage }}
          </div>

          <button type="submit" class="btn-primary" :disabled="isLoading">
            <span v-if="isLoading" class="loader"></span>
            <span v-else>创建账户</span>
          </button>
        </form>

        <div class="divider">
          <span>或</span>
        </div>

        <div class="social-login">
          <button class="social-btn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          </button>
          <button class="social-btn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </button>
          <button class="social-btn">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </button>
        </div>

        <div class="auth-footer">
          <p>已有账户？</p>
          <router-link to="/login" class="link">立即登录</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import userService from '../utils/userService'
import StarField from './StarField.vue'

const router = useRouter()
const containerRef = ref(null)

const USERNAME_REGEX = /^[a-zA-Z][a-zA-Z0-9_]{2,19}$/
const PASSWORD_REGEX = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,}$/

const formData = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const errors = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const generalError = ref('')
const successMessage = ref('')
const isLoading = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const agreeTerms = ref(false)

const mousePos = reactive({ x: 0, y: 0 })
const targetPos = reactive({ x: 0, y: 0 })

const cardStyle = computed(() => ({
  transform: `perspective(1000px) rotateX(${mousePos.y * 5}deg) rotateY(${mousePos.x * -5}deg) translateZ(10px)`,
}))

const passwordStrength = computed(() => {
  const password = formData.password
  if (!password) return 0
  
  let score = 0
  
  if (password.length >= 6) score++
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  
  if (/[a-z]/.test(password)) score++
  if (/[A-Z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[@$!%*?&]/.test(password)) score++
  
  return score
})

const strengthClass = computed(() => {
  if (passwordStrength.value <= 2) return 'weak'
  if (passwordStrength.value <= 4) return 'medium'
  if (passwordStrength.value <= 5) return 'strong'
  return 'very-strong'
})

const strengthText = computed(() => {
  if (passwordStrength.value <= 2) return '弱'
  if (passwordStrength.value <= 4) return '中'
  if (passwordStrength.value <= 5) return '强'
  return '非常强'
})

const handleParallax = (event) => {
  if (!containerRef.value) return
  
  const rect = containerRef.value.getBoundingClientRect()
  const centerX = rect.width / 2
  const centerY = rect.height / 2
  
  targetPos.x = (event.clientX - rect.left - centerX) / centerX
  targetPos.y = (event.clientY - rect.top - centerY) / centerY
}

const animateParallax = () => {
  mousePos.x += (targetPos.x - mousePos.x) * 0.1
  mousePos.y += (targetPos.y - mousePos.y) * 0.1
  
  requestAnimationFrame(animateParallax)
}

animateParallax()

const clearError = (field) => {
  errors[field] = ''
  generalError.value = ''
  successMessage.value = ''
}

const validateForm = () => {
  let isValid = true
  
  if (!formData.username.trim()) {
    errors.username = '请输入用户名'
    isValid = false
  } else if (!USERNAME_REGEX.test(formData.username.trim())) {
    errors.username = '用户名格式错误：必须以字母开头，只能包含字母、数字和下划线，长度3-20个字符'
    isValid = false
  }
  
  if (!formData.email.trim()) {
    errors.email = '请输入邮箱地址'
    isValid = false
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      errors.email = '邮箱格式不正确'
      isValid = false
    }
  }
  
  if (!formData.password) {
    errors.password = '请输入密码'
    isValid = false
  } else if (!PASSWORD_REGEX.test(formData.password)) {
    errors.password = '密码格式错误：必须包含至少一个字母和一个数字，长度至少6个字符'
    isValid = false
  }
  
  if (!formData.confirmPassword) {
    errors.confirmPassword = '请确认密码'
    isValid = false
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = '两次输入的密码不一致'
    isValid = false
  }
  
  if (!agreeTerms.value) {
    generalError.value = '请先阅读并同意服务条款和隐私政策'
    isValid = false
  }
  
  return isValid
}

const handleRegister = async () => {
  if (!validateForm()) return
  
  isLoading.value = true
  generalError.value = ''
  successMessage.value = ''
  
  try {
    const result = await userService.register(
      formData.username.trim(),
      formData.password,
      formData.email.trim()
    )
    
    if (result.success) {
      successMessage.value = `${result.message}，正在跳转到登录页面...`
      setTimeout(() => {
        router.push('/login')
      }, 2000)
    } else {
      generalError.value = result.message
    }
  } catch (error) {
    generalError.value = '注册失败，请稍后重试'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.register-page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  padding: clamp(16px, 4vw, 40px) clamp(12px, 3vw, 24px);
  box-sizing: border-box;
}

.parallax-container {
  position: relative;
  z-index: 10;
  padding: clamp(12px, 3vw, 20px);
  perspective: 1000px;
  width: 100%;
  max-width: 520px;
}

.auth-card {
  background: rgba(15, 12, 41, 0.9);
  backdrop-filter: blur(20px);
  border-radius: clamp(16px, 4vw, 24px);
  padding: clamp(24px, 5vw, 36px);
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.5),
    0 0 0 1px rgba(255, 255, 255, 0.05) inset,
    0 0 100px rgba(240, 147, 251, 0.1);
  transition: transform 0.1s ease-out;
  transform-style: preserve-3d;
  position: relative;
  z-index: 20;
  box-sizing: border-box;
}

.auth-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  border-radius: 24px 24px 0 0;
}

.logo {
  display: flex;
  justify-content: center;
  margin-bottom: clamp(16px, 4vw, 24px);
}

.logo-icon {
  width: clamp(48px, 12vw, 64px);
  height: clamp(48px, 12vw, 64px);
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: clamp(14px, 4vw, 20px);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 
    0 10px 30px rgba(240, 147, 251, 0.4),
    0 0 0 1px rgba(255, 255, 255, 0.1) inset;
  animation: float 3s ease-in-out infinite;
}

.logo-icon svg {
  width: clamp(24px, 6vw, 32px);
  height: clamp(24px, 6vw, 32px);
  color: white;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.auth-header {
  text-align: center;
  margin-bottom: clamp(20px, 5vw, 32px);
}

.auth-header h2 {
  margin: 0 0 clamp(6px, 2vw, 10px) 0;
  font-size: clamp(22px, 6vw, 30px);
  font-weight: 700;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.auth-header p {
  margin: 0;
  color: rgba(255, 255, 255, 0.6);
  font-size: clamp(12px, 3vw, 14px);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: clamp(16px, 4vw, 20px);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: clamp(6px, 2vw, 10px);
}

.form-group label {
  font-size: clamp(12px, 3vw, 14px);
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  gap: clamp(6px, 2vw, 10px);
}

.label-icon {
  width: clamp(14px, 3vw, 18px);
  height: clamp(14px, 3vw, 18px);
  color: #f093fb;
}

.form-group input {
  padding: clamp(12px, 3vw, 16px) clamp(14px, 3vw, 18px);
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: clamp(10px, 3vw, 14px);
  font-size: clamp(13px, 3vw, 15px);
  color: white;
  transition: all 0.3s ease;
  outline: none;
  box-sizing: border-box;
  width: 100%;
}

.form-group input::placeholder {
  color: rgba(255, 255, 255, 0.3);
  font-size: clamp(12px, 3vw, 13px);
}

.form-group input:focus {
  border-color: #f093fb;
  background: rgba(240, 147, 251, 0.1);
  box-shadow: 0 0 0 4px rgba(240, 147, 251, 0.2);
}

.form-group input.is-invalid {
  border-color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
}

.password-input-container {
  position: relative;
  display: flex;
}

.password-input-container input {
  flex: 1;
  padding-right: 50px;
}

.toggle-password {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;
}

.toggle-password:hover {
  color: #f093fb;
}

.toggle-password svg {
  width: 18px;
  height: 18px;
}

.error-message {
  color: #f87171;
  font-size: 12px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.password-strength {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
}

.strength-bar {
  flex: 1;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  overflow: hidden;
}

.strength-bar::after {
  content: '';
  display: block;
  height: 100%;
  transition: width 0.3s ease, background 0.3s ease;
}

.strength-bar.weak::after {
  width: 25%;
  background: #ef4444;
}

.strength-bar.medium::after {
  width: 50%;
  background: #f59e0b;
}

.strength-bar.strong::after {
  width: 75%;
  background: #22c55e;
}

.strength-bar.very-strong::after {
  width: 100%;
  background: #10b981;
}

.strength-text {
  font-size: 12px;
  font-weight: 600;
  min-width: 40px;
}

.strength-text:has(+ .weak) { color: #ef4444; }
.strength-text:has(+ .medium) { color: #f59e0b; }
.strength-text:has(+ .strong) { color: #22c55e; }
.strength-text:has(+ .very-strong) { color: #10b981; }

.terms {
  margin-top: -5px;
}

.checkbox-container {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  cursor: pointer;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  user-select: none;
  line-height: 1.5;
}

.checkbox-container input {
  display: none;
}

.checkmark {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
  margin-top: 2px;
}

.checkbox-container input:checked + .checkmark {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-color: #f093fb;
}

.checkbox-container input:checked + .checkmark::after {
  content: '✓';
  color: white;
  font-size: 12px;
  font-weight: bold;
}

.checkbox-container a {
  color: #f093fb;
  text-decoration: none;
}

.checkbox-container a:hover {
  text-decoration: underline;
}

.general-error {
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #fca5a5;
  padding: 14px;
  border-radius: 12px;
  font-size: 14px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.general-error svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.success-message {
  background: rgba(16, 185, 129, 0.15);
  border: 1px solid rgba(16, 185, 129, 0.3);
  color: #6ee7b7;
  padding: 14px;
  border-radius: 12px;
  font-size: 14px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.success-message svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.btn-primary {
  padding: clamp(12px, 3vw, 18px) clamp(20px, 4vw, 28px);
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  border: none;
  border-radius: clamp(10px, 3vw, 14px);
  font-size: clamp(14px, 3vw, 17px);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(8px, 2vw, 12px);
  box-sizing: border-box;
  width: 100%;
}

.btn-primary::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.btn-primary:hover:not(:disabled)::before {
  left: 100%;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 15px 30px rgba(240, 147, 251, 0.4);
}

.btn-primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loader {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.divider {
  display: flex;
  align-items: center;
  margin: 24px 0;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: rgba(255, 255, 255, 0.1);
}

.divider span {
  padding: 0 16px;
  color: rgba(255, 255, 255, 0.4);
  font-size: 13px;
}

.social-login {
  display: flex;
  justify-content: center;
  gap: clamp(12px, 3vw, 18px);
}

.social-btn {
  width: clamp(44px, 10vw, 52px);
  height: clamp(44px, 10vw, 52px);
  border-radius: clamp(10px, 3vw, 14px);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.social-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.social-btn svg {
  width: clamp(18px, 4vw, 24px);
  height: clamp(18px, 4vw, 24px);
  color: rgba(255, 255, 255, 0.8);
}

.auth-footer {
  margin-top: clamp(24px, 5vw, 32px);
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(6px, 2vw, 10px);
  padding-top: clamp(16px, 4vw, 24px);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  flex-wrap: wrap;
}

.auth-footer p {
  margin: 0;
  color: rgba(255, 255, 255, 0.6);
  font-size: clamp(12px, 3vw, 14px);
}

.link {
  color: #f093fb;
  text-decoration: none;
  font-weight: 600;
  font-size: clamp(12px, 3vw, 14px);
  transition: all 0.2s ease;
  position: relative;
  word-break: keep-all;
}

.link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #f093fb, #f5576c);
  transition: width 0.3s ease;
}

.link:hover::after {
  width: 100%;
}

.link:hover {
  color: #f5a0ff;
}

@media (max-width: 768px) {
  .register-page {
    padding: 16px;
  }
  
  .parallax-container {
    padding: 12px;
  }
  
  .auth-card {
    padding: 24px;
  }
}

@media (max-width: 480px) {
  .register-page {
    padding: 12px 8px;
  }
  
  .parallax-container {
    padding: 8px;
  }
  
  .auth-card {
    padding: 20px 16px;
    border-radius: 16px;
  }
  
  .auth-header h2 {
    font-size: 22px;
  }
  
  .logo-icon {
    width: 48px;
    height: 48px;
    border-radius: 14px;
  }
  
  .form-group input {
    padding: 12px 14px;
    font-size: 14px;
  }
  
  .btn-primary {
    padding: 12px 20px;
    font-size: 15px;
  }
  
  .social-btn {
    width: 44px;
    height: 44px;
    border-radius: 10px;
  }
}
</style>
