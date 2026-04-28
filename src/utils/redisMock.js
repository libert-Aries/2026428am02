class RedisMock {
  constructor() {
    this.storage = window.localStorage
  }

  set(key, value) {
    this.storage.setItem(key, JSON.stringify(value))
  }

  get(key) {
    const item = this.storage.getItem(key)
    return item ? JSON.parse(item) : null
  }

  del(key) {
    this.storage.removeItem(key)
  }

  exists(key) {
    return this.storage.getItem(key) !== null
  }

  keys(pattern = '*') {
    const keys = []
    for (let i = 0; i < this.storage.length; i++) {
      const key = this.storage.key(i)
      if (pattern === '*' || key.includes(pattern.replace('*', ''))) {
        keys.push(key)
      }
    }
    return keys
  }

  expire(key, seconds) {
    const value = this.get(key)
    if (value) {
      const data = {
        value,
        expireAt: Date.now() + seconds * 1000
      }
      this.storage.setItem(`_expire_${key}`, JSON.stringify(data))
    }
  }

  ttl(key) {
    const expireData = this.storage.getItem(`_expire_${key}`)
    if (expireData) {
      const data = JSON.parse(expireData)
      const remaining = data.expireAt - Date.now()
      return remaining > 0 ? Math.ceil(remaining / 1000) : -2
    }
    return -1
  }

  hset(key, field, value) {
    const hash = this.get(key) || {}
    hash[field] = value
    this.set(key, hash)
  }

  hget(key, field) {
    const hash = this.get(key)
    return hash ? hash[field] : null
  }

  hgetall(key) {
    return this.get(key) || {}
  }

  hdel(key, field) {
    const hash = this.get(key)
    if (hash && hash[field]) {
      delete hash[field]
      this.set(key, hash)
      return 1
    }
    return 0
  }

  hexists(key, field) {
    const hash = this.get(key)
    return hash ? hash[field] !== undefined : false
  }

  lpush(key, value) {
    const list = this.get(key) || []
    list.unshift(value)
    this.set(key, list)
    return list.length
  }

  rpush(key, value) {
    const list = this.get(key) || []
    list.push(value)
    this.set(key, list)
    return list.length
  }

  lpop(key) {
    const list = this.get(key)
    if (list && list.length > 0) {
      const value = list.shift()
      this.set(key, list)
      return value
    }
    return null
  }

  rpop(key) {
    const list = this.get(key)
    if (list && list.length > 0) {
      const value = list.pop()
      this.set(key, list)
      return value
    }
    return null
  }

  lrange(key, start, stop) {
    const list = this.get(key) || []
    if (start < 0) start = list.length + start
    if (stop < 0) stop = list.length + stop
    return list.slice(start, stop + 1)
  }

  sadd(key, value) {
    const set = this.get(key) || []
    if (!set.includes(value)) {
      set.push(value)
      this.set(key, set)
      return 1
    }
    return 0
  }

  smembers(key) {
    return this.get(key) || []
  }

  srem(key, value) {
    const set = this.get(key) || []
    const index = set.indexOf(value)
    if (index !== -1) {
      set.splice(index, 1)
      this.set(key, set)
      return 1
    }
    return 0
  }

  incr(key) {
    const value = this.get(key)
    const newVal = (value !== null ? parseInt(value) : 0) + 1
    this.set(key, newVal)
    return newVal
  }

  decr(key) {
    const value = this.get(key)
    const newVal = (value !== null ? parseInt(value) : 0) - 1
    this.set(key, newVal)
    return newVal
  }

  flushall() {
    this.storage.clear()
  }
}

const redisMock = new RedisMock()
export default redisMock
