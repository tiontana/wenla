<template>
  <view class="swipe-action" ref="swipeRef">
    <view 
      class="swipe-wrapper"
      @touchstart="handleTouchStart"
      @touchmove="handleTouchMove"
      @touchend="handleTouchEnd"
      @touchcancel="handleTouchEnd"
    >
      <view class="swipe-actions">
        <view 
          class="swipe-btn swipe-btn-delete" 
          @click.stop="handleDelete"
        >
          <text class="action-text">删除</text>
        </view>
      </view>
      <view class="swipe-content" :style="{ transform: `translate3d(${currentTranslate}px, 0, 0)` }">
        <slot></slot>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'delete'): void
}>()

const isOpen = ref(false)
const startX = ref(0)
const startY = ref(0)
const directionLocked = ref<'x' | 'y' | null>(null)
const actionBtnWidth = 80
const currentTranslate = ref(0)
let rafId: number | null = null

const handleTouchStart = (e: TouchEvent) => {
  startX.value = e.touches[0].clientX
  startY.value = e.touches[0].clientY
  directionLocked.value = null
  if (rafId) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

const handleTouchMove = (e: TouchEvent) => {
  const moveX = e.touches[0].clientX - startX.value
  const moveY = e.touches[0].clientY - startY.value
  
  if (!directionLocked.value) {
    if (Math.abs(moveX) > Math.abs(moveY) && Math.abs(moveX) > 5) {
      directionLocked.value = 'x'
    } else if (Math.abs(moveY) > Math.abs(moveX) && Math.abs(moveY) > 5) {
      directionLocked.value = 'y'
    }
  }
  
  if (directionLocked.value === 'x') {
    if (e.cancelable) {
      e.preventDefault()
    }
    e.stopPropagation()
    
    let newTranslate: number
    if (moveX < 0) {
      newTranslate = Math.max(moveX, -actionBtnWidth)
    } else if (isOpen.value) {
      newTranslate = Math.min(0, -actionBtnWidth + moveX)
    } else {
      newTranslate = 0
    }
    
    currentTranslate.value = newTranslate
  }
}

const handleTouchEnd = (e: TouchEvent) => {
  if (directionLocked.value !== 'x') return
  
  e.stopPropagation()
  
  const threshold = actionBtnWidth / 2
  
  if (currentTranslate.value < -threshold) {
    animateTo(-actionBtnWidth)
    isOpen.value = true
  } else {
    animateTo(0)
    isOpen.value = false
  }
  
  directionLocked.value = null
}

const animateTo = (targetX: number) => {
  const startX = currentTranslate.value
  const diff = targetX - startX
  
  if (Math.abs(diff) < 0.5) {
    currentTranslate.value = targetX
    return
  }
  
  const duration = 200
  const startTime = performance.now()
  
  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    
    const easeOut = 1 - Math.pow(1 - progress, 3)
    
    currentTranslate.value = startX + diff * easeOut
    
    if (progress < 1) {
      rafId = requestAnimationFrame(animate)
    } else {
      rafId = null
    }
  }
  
  rafId = requestAnimationFrame(animate)
}

const handleDelete = () => {
  animateTo(0)
  isOpen.value = false
  setTimeout(() => {
    emit('delete')
  }, 200)
}

const close = () => {
  animateTo(0)
  isOpen.value = false
}

defineExpose({ close })
</script>

<style lang="scss" scoped>
.swipe-action {
  touch-action: pan-y;
  overflow: hidden;
  
  .swipe-wrapper {
    position: relative;
    overflow: hidden;
  }
  
  .swipe-actions {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 80px;
    display: flex;
    z-index: 1;
    
    .swipe-btn {
      width: 80px;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      touch-action: none;
      
      .action-text {
        font-size: 14px;
        color: #ffffff;
        font-weight: 500;
      }
      
      &.swipe-btn-delete {
        background: #FF4D4F;
      }
    }
  }
  
  .swipe-content {
    position: relative;
    z-index: 10;
    background: #ffffff;
    will-change: transform;
    transform: translate3d(0, 0, 0);
  }
}
</style>
