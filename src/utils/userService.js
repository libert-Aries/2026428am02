import redisMock from './redisMock'

class UserService {
  constructor() {
    this.USERS_KEY = 'users'
    this.CURRENT_USER_KEY = 'currentUser'
    this.LOGIN_ATTEMPTS_PREFIX = 'login_attempts:'
    this.LOCK_PREFIX = 'lock:'
  }

  async register(username, password, email) {
    if (!username || !password || !email) {
      return { success: false, message: '所有字段都是必填的' }
    }

    if (username.length < 3) {
      return { success: false, message: '用户名至少需要3个字符' }
    }

    if (password.length < 6) {
      return { success: false, message: '密码至少需要6个字符' }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return { success: false, message: '邮箱格式不正确' }
    }

    const users = redisMock.hgetall(this.USERS_KEY) || {}

    if (users[username]) {
      return { success: false, message: '用户名已存在' }
    }

    const emailExists = Object.values(users).some(user => user.email === email)
    if (emailExists) {
      return { success: false, message: '邮箱已被注册' }
    }

    const hashedPassword = this.hashPassword(password)

    const user = {
      username,
      password: hashedPassword,
      email,
      createdAt: new Date().toISOString(),
      lastLogin: null
    }

    redisMock.hset(this.USERS_KEY, username, user)

    return { success: true, message: '注册成功' }
  }

  async login(username, password) {
    if (!username || !password) {
      return { success: false, message: '用户名和密码都是必填的' }
    }

    const lockKey = `${this.LOCK_PREFIX}${username}`
    if (redisMock.exists(lockKey)) {
      const ttl = redisMock.ttl(lockKey)
      return { 
        success: false, 
        message: `账户已被锁定，请在${ttl}秒后重试` 
      }
    }

    const user = redisMock.hget(this.USERS_KEY, username)

    if (!user) {
      await this.incrementLoginAttempts(username)
      return { success: false, message: '用户名或密码错误' }
    }

    const hashedPassword = this.hashPassword(password)
    if (user.password !== hashedPassword) {
      await this.incrementLoginAttempts(username)
      return { success: false, message: '用户名或密码错误' }
    }

    const updatedUser = {
      ...user,
      lastLogin: new Date().toISOString()
    }
    redisMock.hset(this.USERS_KEY, username, updatedUser)

    const sessionUser = {
      username: user.username,
      email: user.email,
      lastLogin: updatedUser.lastLogin
    }
    redisMock.set(this.CURRENT_USER_KEY, sessionUser)
    redisMock.expire(this.CURRENT_USER_KEY, 3600)

    this.clearLoginAttempts(username)

    return { 
      success: true, 
      message: '登录成功', 
      user: sessionUser 
    }
  }

  async logout() {
    redisMock.del(this.CURRENT_USER_KEY)
    return { success: true, message: '已退出登录' }
  }

  getCurrentUser() {
    const currentUser = redisMock.get(this.CURRENT_USER_KEY)
    return currentUser
  }

  isLoggedIn() {
    return redisMock.exists(this.CURRENT_USER_KEY)
  }

  async incrementLoginAttempts(username) {
    const attemptsKey = `${this.LOGIN_ATTEMPTS_PREFIX}${username}`
    const attempts = redisMock.incr(attemptsKey)
    redisMock.expire(attemptsKey, 300)

    if (attempts >= 5) {
      const lockKey = `${this.LOCK_PREFIX}${username}`
      redisMock.set(lockKey, true)
      redisMock.expire(lockKey, 60)
    }
  }

  clearLoginAttempts(username) {
    const attemptsKey = `${this.LOGIN_ATTEMPTS_PREFIX}${username}`
    redisMock.del(attemptsKey)
  }

  hashPassword(password) {
    let hash = 0
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i)
      hash = ((hash << 5) - hash) + char
      hash = hash & hash
    }
    return `hashed_${Math.abs(hash)}`
  }
}

const userService = new UserService()
export default userService
