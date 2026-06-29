<template>
  <view class="pagination">
    <view class="page-info">
      <text class="page-text">共 {{ total }} 条</text>
    </view>
    <view class="page-controls">
      <view class="page-btn" :class="{ disabled: current === 1 }" @click="handlePrev">
        <text class="btn-icon">‹</text>
      </view>
      <view class="page-num">{{ current }}</view>
      <view class="page-btn" :class="{ disabled: current >= totalPages }" @click="handleNext">
        <text class="btn-icon">›</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  current: number
  total: number
  pageSize: number
}>()

const emit = defineEmits<{
  (e: 'change', page: number): void
}>()

const totalPages = computed(() => Math.ceil(props.total / props.pageSize))

const handlePrev = () => {
  if (props.current > 1) {
    emit('change', props.current - 1)
  }
}

const handleNext = () => {
  if (props.current < totalPages.value) {
    emit('change', props.current + 1)
  }
}
</script>

<style lang="scss" scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  
  .page-info {
    .page-text {
      font-size: 26rpx;
      color: #999999;
    }
  }
  
  .page-controls {
    display: flex;
    align-items: center;
    gap: 16rpx;
    
    .page-btn {
      width: 64rpx;
      height: 64rpx;
      background: #F5F5F5;
      border-radius: 8rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      
      &.disabled {
        opacity: 0.5;
        pointer-events: none;
      }
      
      .btn-icon {
        font-size: 32rpx;
        color: #666666;
      }
    }
    
    .page-num {
      font-size: 28rpx;
      color: #1A1A1A;
      min-width: 48rpx;
      text-align: center;
    }
  }
}
</style>