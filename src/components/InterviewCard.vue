<template>
  <view class="interview-card" :class="{ 'has-border': showBorder }" @click="handleClick">
    <view class="card-left">
      <view class="company-name">{{ item.companyName }}</view>
      <view class="position">{{ item.position }}</view>
      <view class="card-info">
        <view class="info-item">
          <text class="info-icon">👤</text>
          <text class="info-text">{{ item.interviewer }}</text>
        </view>
        <view class="info-item">
          <text class="info-icon">📅</text>
          <text class="info-text">{{ formatTime(item.startTime) }}</text>
        </view>
      </view>
      <view class="card-tags">
        <view class="tag tag-type">{{ typeLabel }}</view>
        <view class="tag tag-status" :style="{ background: statusBgColor, color: statusColor }">
          {{ statusLabel }}
        </view>
      </view>
    </view>
    
    <view class="card-right">
      <view class="card-arrow">›</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Interview } from '@/api/interview'
import { InterviewStatus, InterviewType } from '@/utils/status'

const props = withDefaults(defineProps<{
  item: Interview
  showBorder?: boolean
}>(), {
  showBorder: true
})

const emit = defineEmits<{
  (e: 'click'): void
  (e: 'edit'): void
  (e: 'delete'): void
}>()

const typeLabel = computed(() => InterviewType.getLabel(props.item.type))
const statusLabel = computed(() => InterviewStatus.getLabel(props.item.status))
const statusColor = computed(() => InterviewStatus.getColor(props.item.status))
const statusBgColor = computed(() => {
  const color = InterviewStatus.getColor(props.item.status)
  if (color === '#FAAD14') return '#FFF7E6'
  if (color === '#1677FF') return '#E6F7FF'
  if (color === '#52C41A') return '#F6FFED'
  return '#F5F5F5'
})

const formatTime = (time: string) => {
  return time.substring(5, 16)
}

const handleClick = () => {
  emit('click')
}
</script>

<style lang="scss" scoped>
.interview-card {
  padding: 28rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  
  &.has-border::after {
    content: '';
    position: absolute;
    left: 28rpx;
    right: 0;
    bottom: 0;
    height: 1rpx;
    background: #EBEBEB;
  }
  
  .card-left {
    flex: 1;
    
    .company-name {
      font-size: 32rpx;
      font-weight: 600;
      color: #1A1A1A;
      margin-bottom: 10rpx;
    }
    
    .position {
      font-size: 26rpx;
      color: #666666;
      margin-bottom: 18rpx;
    }
    
    .card-info {
      display: flex;
      gap: 32rpx;
      margin-bottom: 18rpx;
      
      .info-item {
        display: flex;
        align-items: center;
        gap: 8rpx;
        
        .info-icon {
          font-size: 24rpx;
        }
        
        .info-text {
          font-size: 24rpx;
          color: #999999;
        }
      }
    }
    
    .card-tags {
      display: flex;
      gap: 12rpx;
      
      .tag {
        padding: 8rpx 18rpx;
        border-radius: 10rpx;
        font-size: 22rpx;
        
        &.tag-type {
          background: #F0F2F5;
          color: #666666;
        }
        
        &.tag-status {
          font-weight: 500;
        }
      }
    }
  }
  
  .card-right {
    padding-left: 16rpx;
    
    .card-arrow {
      font-size: 36rpx;
      color: #CCCCCC;
      font-weight: 300;
    }
  }
}
</style>
