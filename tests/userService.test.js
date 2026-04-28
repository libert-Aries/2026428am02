import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import userService from '../src/utils/userService'
import redisMock from '../src/utils/redisMock'

describe('User Service', () => {
  beforeEach(() => {
    redisMock.flushall()
  })

  afterEach(() => {
    redisMock.flushall()
  })

  describe('Register Function', () => {
    it('should register a new user successfully', async () => {
      const result = await userService.register('testuser', 'password123', 'test@example.com')
      
      expect(result.success).toBe(true)
      expect(result.message).toBe('注册成功')
      
      const users = redisMock.hgetall('users')
      expect(users['testuser']).toBeDefined()
      expect(users['testuser'].email).toBe('test@example.com')
    })

    it('should fail to register with missing fields', async () => {
      const result = await userService.register('', 'password123', 'test@example.com')
      expect(result.success).toBe(false)
      expect(result.message).toBe('所有字段都是必填的')
    })

    it('should fail to register with short username', async () => {
      const result = await userService.register('ab', 'password123', 'test@example.com')
      expect(result.success).toBe(false)
      expect(result.message).toBe('用户名至少需要3个字符')
    })

    it('should fail to register with short password', async () => {
      const result = await userService.register('testuser', '12345', 'test@example.com')
      expect(result.success).toBe(false)
      expect(result.message).toBe('密码至少需要6个字符')
    })

    it('should fail to register with invalid email', async () => {
      const result = await userService.register('testuser', 'password123', 'invalid-email')
      expect(result.success).toBe(false)
      expect(result.message).toBe('邮箱格式不正确')
    })

    it('should fail to register with existing username', async () => {
      await userService.register('testuser', 'password123', 'test@example.com')
      const result = await userService.register('testuser', 'password456', 'another@example.com')
      
      expect(result.success).toBe(false)
      expect(result.message).toBe('用户名已存在')
    })

    it('should fail to register with existing email', async () => {
      await userService.register('testuser1', 'password123', 'test@example.com')
      const result = await userService.register('testuser2', 'password456', 'test@example.com')
      
      expect(result.success).toBe(false)
      expect(result.message).toBe('邮箱已被注册')
    })
  })

  describe('Login Function', () => {
    beforeEach(async () => {
      await userService.register('testuser', 'password123', 'test@example.com')
    })

    it('should login successfully with correct credentials', async () => {
      const result = await userService.login('testuser', 'password123')
      
      expect(result.success).toBe(true)
      expect(result.message).toBe('登录成功')
      expect(result.user).toBeDefined()
      expect(result.user.username).toBe('testuser')
      expect(result.user.email).toBe('test@example.com')
      
      const currentUser = userService.getCurrentUser()
      expect(currentUser).toBeDefined()
      expect(currentUser.username).toBe('testuser')
    })

    it('should fail to login with missing username', async () => {
      const result = await userService.login('', 'password123')
      expect(result.success).toBe(false)
      expect(result.message).toBe('用户名和密码都是必填的')
    })

    it('should fail to login with missing password', async () => {
      const result = await userService.login('testuser', '')
      expect(result.success).toBe(false)
      expect(result.message).toBe('用户名和密码都是必填的')
    })

    it('should fail to login with non-existent user', async () => {
      const result = await userService.login('nonexistent', 'password123')
      expect(result.success).toBe(false)
      expect(result.message).toBe('用户名或密码错误')
    })

    it('should fail to login with wrong password', async () => {
      const result = await userService.login('testuser', 'wrongpassword')
      expect(result.success).toBe(false)
      expect(result.message).toBe('用户名或密码错误')
    })

    it('should lock account after 5 failed login attempts', async () => {
      for (let i = 0; i < 5; i++) {
        await userService.login('testuser', 'wrongpassword')
      }
      
      const result = await userService.login('testuser', 'wrongpassword')
      expect(result.success).toBe(false)
      expect(result.message).toContain('账户已被锁定')
    })

    it('should clear login attempts after successful login', async () => {
      for (let i = 0; i < 3; i++) {
        await userService.login('testuser', 'wrongpassword')
      }
      
      const attemptsKey = 'login_attempts:testuser'
      expect(redisMock.exists(attemptsKey)).toBe(true)
      
      await userService.login('testuser', 'password123')
      
      expect(redisMock.exists(attemptsKey)).toBe(false)
    })
  })

  describe('Logout Function', () => {
    beforeEach(async () => {
      await userService.register('testuser', 'password123', 'test@example.com')
      await userService.login('testuser', 'password123')
    })

    it('should logout successfully', async () => {
      expect(userService.isLoggedIn()).toBe(true)
      
      const result = await userService.logout()
      
      expect(result.success).toBe(true)
      expect(result.message).toBe('已退出登录')
      expect(userService.isLoggedIn()).toBe(false)
    })
  })

  describe('Current User Function', () => {
    it('should return null when no user is logged in', () => {
      const currentUser = userService.getCurrentUser()
      expect(currentUser).toBeNull()
    })

    it('should return current user when logged in', async () => {
      await userService.register('testuser', 'password123', 'test@example.com')
      await userService.login('testuser', 'password123')
      
      const currentUser = userService.getCurrentUser()
      expect(currentUser).toBeDefined()
      expect(currentUser.username).toBe('testuser')
      expect(currentUser.email).toBe('test@example.com')
    })
  })

  describe('Is Logged In Function', () => {
    it('should return false when no user is logged in', () => {
      expect(userService.isLoggedIn()).toBe(false)
    })

    it('should return true when user is logged in', async () => {
      await userService.register('testuser', 'password123', 'test@example.com')
      await userService.login('testuser', 'password123')
      
      expect(userService.isLoggedIn()).toBe(true)
    })
  })
})
