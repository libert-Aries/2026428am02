<template>
  <canvas 
    ref="canvasRef" 
    class="star-field"
    @mousemove="handleMouseMove"
  ></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted, reactive } from 'vue'

const canvasRef = ref(null)
const mousePos = reactive({ x: 0, y: 0 })
let animationId = null
let ctx = null
let canvas = null

class Star {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth
    this.canvasHeight = canvasHeight
    this.reset()
  }

  reset() {
    this.x = Math.random() * this.canvasWidth
    this.y = Math.random() * this.canvasHeight
    this.size = Math.random() * 2 + 0.5
    this.baseOpacity = Math.random() * 0.5 + 0.3
    this.opacity = this.baseOpacity
    this.twinkleSpeed = Math.random() * 0.02 + 0.01
    this.twinkleDirection = Math.random() > 0.5 ? 1 : -1
    this.parallaxLayer = Math.floor(Math.random() * 3)
  }

  update(mouseX, mouseY) {
    this.opacity += this.twinkleSpeed * this.twinkleDirection
    if (this.opacity >= 1 || this.opacity <= this.baseOpacity * 0.3) {
      this.twinkleDirection *= -1
    }

    const parallaxFactors = [0.01, 0.02, 0.03]
    const factor = parallaxFactors[this.parallaxLayer]
    const targetX = this.x + (mouseX - this.canvasWidth / 2) * factor
    const targetY = this.y + (mouseY - this.canvasHeight / 2) * factor
    
    this.x = this.x + (targetX - this.x) * 0.05
    this.y = this.y + (targetY - this.y) * 0.05

    if (this.x < 0) this.x = this.canvasWidth
    if (this.x > this.canvasWidth) this.x = 0
    if (this.y < 0) this.y = this.canvasHeight
    if (this.y > this.canvasHeight) this.y = 0
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`
    ctx.fill()

    if (this.size > 1.5) {
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity * 0.2})`
      ctx.fill()
    }
  }
}

class Meteor {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth
    this.canvasHeight = canvasHeight
    this.reset()
  }

  reset() {
    const side = Math.random()
    if (side < 0.5) {
      this.x = Math.random() * this.canvasWidth
      this.y = -50
    } else {
      this.x = this.canvasWidth + 50
      this.y = Math.random() * (this.canvasHeight / 2)
    }
    
    this.length = Math.random() * 80 + 60
    this.speed = Math.random() * 15 + 10
    this.angle = Math.PI / 4 + Math.random() * 0.5
    this.opacity = Math.random() * 0.5 + 0.5
    this.color = this.getRandomColor()
    this.active = true
  }

  getRandomColor() {
    const colors = [
      { r: 255, g: 255, b: 255 },
      { r: 173, g: 216, b: 230 },
      { r: 255, g: 218, b: 185 },
      { r: 221, g: 160, b: 221 },
      { r: 176, g: 224, b: 230 }
    ]
    return colors[Math.floor(Math.random() * colors.length)]
  }

  update() {
    this.x += Math.cos(this.angle) * this.speed
    this.y += Math.sin(this.angle) * this.speed
    this.opacity -= 0.008

    if (this.x > this.canvasWidth + 100 || 
        this.y > this.canvasHeight + 100 || 
        this.opacity <= 0) {
      this.active = false
    }
  }

  draw(ctx) {
    const tailX = this.x - Math.cos(this.angle) * this.length
    const tailY = this.y - Math.sin(this.angle) * this.length

    const gradient = ctx.createLinearGradient(this.x, this.y, tailX, tailY)
    gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`)
    gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`)

    ctx.beginPath()
    ctx.moveTo(this.x, this.y)
    ctx.lineTo(tailX, tailY)
    ctx.strokeStyle = gradient
    ctx.lineWidth = 3
    ctx.lineCap = 'round'
    ctx.stroke()

    ctx.beginPath()
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`
    ctx.fill()
  }
}

const handleMouseMove = (event) => {
  const rect = canvas.getBoundingClientRect()
  mousePos.x = event.clientX - rect.left
  mousePos.y = event.clientY - rect.top
}

const initCanvas = () => {
  canvas = canvasRef.value
  ctx = canvas.getContext('2d')
  
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)
}

const resizeCanvas = () => {
  if (canvas) {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    
    mousePos.x = canvas.width / 2
    mousePos.y = canvas.height / 2
  }
}

const animate = (stars, meteors) => {
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
  gradient.addColorStop(0, '#0f0c29')
  gradient.addColorStop(0.5, '#302b63')
  gradient.addColorStop(1, '#24243e')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const radialGradient = ctx.createRadialGradient(
    canvas.width * 0.2, canvas.height * 0.3, 0,
    canvas.width * 0.2, canvas.height * 0.3, canvas.width * 0.8
  )
  radialGradient.addColorStop(0, 'rgba(102, 126, 234, 0.15)')
  radialGradient.addColorStop(0.5, 'rgba(118, 75, 162, 0.1)')
  radialGradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = radialGradient
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const radialGradient2 = ctx.createRadialGradient(
    canvas.width * 0.8, canvas.height * 0.7, 0,
    canvas.width * 0.8, canvas.height * 0.7, canvas.width * 0.6
  )
  radialGradient2.addColorStop(0, 'rgba(255, 107, 107, 0.1)')
  radialGradient2.addColorStop(0.5, 'rgba(255, 193, 7, 0.05)')
  radialGradient2.addColorStop(1, 'rgba(0, 0, 0, 0)')
  ctx.fillStyle = radialGradient2
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  stars.forEach(star => {
    star.update(mousePos.x, mousePos.y)
    star.draw(ctx)
  })

  meteors.forEach((meteor, index) => {
    if (meteor.active) {
      meteor.update()
      meteor.draw(ctx)
    }
  })

  if (Math.random() < 0.008 && meteors.filter(m => m.active).length < 5) {
    const inactiveMeteor = meteors.find(m => !m.active)
    if (inactiveMeteor) {
      inactiveMeteor.reset()
    }
  }

  animationId = requestAnimationFrame(() => animate(stars, meteors))
}

onMounted(() => {
  initCanvas()
  
  const stars = []
  const starCount = Math.floor((canvas.width * canvas.height) / 4000)
  
  for (let i = 0; i < starCount; i++) {
    stars.push(new Star(canvas.width, canvas.height))
  }

  const meteors = []
  for (let i = 0; i < 8; i++) {
    const meteor = new Meteor(canvas.width, canvas.height)
    meteor.active = false
    meteors.push(meteor)
  }

  animate(stars, meteors)
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  window.removeEventListener('resize', resizeCanvas)
})
</script>

<style scoped>
.star-field {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  cursor: default;
}
</style>
