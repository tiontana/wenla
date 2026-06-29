<template>
  <view class="filter-panel" :class="{ 'is-show': visible }">
    <view class="filter-mask" @click="$emit('close')"></view>
    <view class="filter-content">
      <view class="filter-header">
        <text class="filter-title">筛选</text>
        <text class="filter-reset" @click="handleReset">重置</text>
      </view>
      
      <view class="filter-section">
        <text class="filter-label">面试状态</text>
        <view class="filter-options">
          <view 
            class="filter-option" 
            :class="{ active: status === '' }"
            @click="handleStatusChange('')"
          >
            全部
          </view>
          <view 
            class="filter-option" 
            :class="{ active: status === 'pending' }"
            @click="handleStatusChange('pending')"
          >
            待面试
          </view>
          <view 
            class="filter-option" 
            :class="{ active: status === 'in_progress' }"
            @click="handleStatusChange('in_progress')"
          >
            进行中
          </view>
          <view 
            class="filter-option" 
            :class="{ active: status === 'completed' }"
            @click="handleStatusChange('completed')"
          >
            已完成
          </view>
        </view>
      </view>
      
      <view class="filter-section">
        <text class="filter-label">面试类型</text>
        <view class="filter-options">
          <view 
            class="filter-option" 
            :class="{ active: type === '' }"
            @click="handleTypeChange('')"
          >
            全部
          </view>
          <view 
            class="filter-option" 
            :class="{ active: type === 'online' }"
            @click="handleTypeChange('online')"
          >
            线上
          </view>
          <view 
            class="filter-option" 
            :class="{ active: type === 'offline' }"
            @click="handleTypeChange('offline')"
          >
            线下
          </view>
          <view 
            class="filter-option" 
            :class="{ active: type === 'phone' }"
            @click="handleTypeChange('phone')"
          >
            电话
          </view>
        </view>
      </view>
      
      <view class="filter-section">
        <text class="filter-label">公司名称</text>
        <view class="filter-input-wrapper">
          <input 
            class="filter-input" 
            type="text" 
            placeholder="请输入公司名称"
            :value="companyName"
            @input="handleCompanyNameChange"
          />
        </view>
      </view>
      
      <view class="filter-section">
        <text class="filter-label">职位名称</text>
        <view class="filter-input-wrapper">
          <input 
            class="filter-input" 
            type="text" 
            placeholder="请输入职位名称"
            :value="position"
            @input="handlePositionChange"
          />
        </view>
      </view>
      
      <view class="filter-actions">
        <view class="filter-btn filter-btn-cancel" @click="$emit('close')">取消</view>
        <view class="filter-btn filter-btn-confirm" @click="handleConfirm">确认</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  visible: boolean
  initialStatus?: string
  initialType?: string
  initialCompanyName?: string
  initialPosition?: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'confirm', filters: { status: string; type: string; companyName: string; position: string }): void
}>()

const status = ref(props.initialStatus || '')
const type = ref(props.initialType || '')
const companyName = ref(props.initialCompanyName || '')
const position = ref(props.initialPosition || '')

watch(() => props.visible, (val) => {
  if (val) {
    status.value = props.initialStatus || ''
    type.value = props.initialType || ''
    companyName.value = props.initialCompanyName || ''
    position.value = props.initialPosition || ''
  }
})

const handleStatusChange = (val: string) => {
  status.value = val
}

const handleTypeChange = (val: string) => {
  type.value = val
}

const handleCompanyNameChange = (e: any) => {
  companyName.value = e.detail.value
}

const handlePositionChange = (e: any) => {
  position.value = e.detail.value
}

const handleReset = () => {
  status.value = ''
  type.value = ''
  companyName.value = ''
  position.value = ''
}

const handleConfirm = () => {
  emit('confirm', {
    status: status.value,
    type: type.value,
    companyName: companyName.value,
    position: position.value
  })
}
</script>

<style lang="scss" scoped>
.filter-panel {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  
  &.is-show {
    pointer-events: auto;
    opacity: 1;
    
    .filter-content {
      transform: translateY(0) translateX(0);
    }
    
    .filter-mask {
      opacity: 1;
    }
  }
  
  .filter-mask {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.4) 100%);
    opacity: 0;
    transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .filter-content {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: #ffffff;
    border-radius: 40rpx 40rpx 0 0;
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);
    transform: translateY(100%) translateX(0);
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    max-height: 85vh;
    overflow-y: auto;
  }
  
  .filter-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 40rpx 40rpx 32rpx;
    border-bottom: 1rpx solid #F0F0F0;
    
    .filter-title {
      font-size: 36rpx;
      font-weight: 600;
      color: #1A1A1A;
      letter-spacing: 2rpx;
    }
    
    .filter-reset {
      font-size: 28rpx;
      color: #1677FF;
      font-weight: 500;
    }
  }
  
  .filter-section {
    padding: 32rpx 40rpx;
    
    .filter-label {
      font-size: 28rpx;
      color: #666666;
      margin-bottom: 20rpx;
      display: block;
      font-weight: 500;
    }
    
    .filter-options {
      display: flex;
      flex-wrap: wrap;
      gap: 20rpx;
      
      .filter-option {
        padding: 18rpx 36rpx;
        background: #F5F5F5;
        border-radius: 36rpx;
        font-size: 28rpx;
        color: #666666;
        border: 2rpx solid transparent;
        transition: all 0.3s ease;
        
        &.active {
          background: rgba(22, 119, 255, 0.1);
          color: #1677FF;
          border-color: #1677FF;
        }
      }
    }
    
    .filter-input-wrapper {
      .filter-input {
        width: 100%;
        height: 88rpx;
        background: #F8F9FA;
        border-radius: 20rpx;
        padding: 0 28rpx;
        font-size: 28rpx;
        box-sizing: border-box;
        border: 2rpx solid transparent;
        transition: all 0.3s ease;
        
        &:focus {
          border-color: #1677FF;
          background: #ffffff;
        }
      }
    }
  }
  
  .filter-actions {
    display: flex;
    gap: 24rpx;
    padding: 32rpx 40rpx;
    padding-top: 16rpx;
    
    .filter-btn {
      flex: 1;
      height: 96rpx;
      border-radius: 48rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32rpx;
      font-weight: 600;
      letter-spacing: 2rpx;
      
      &.filter-btn-cancel {
        background: #F0F2F5;
        color: #666666;
      }
      
      &.filter-btn-confirm {
        background: linear-gradient(135deg, #1677FF 0%, #4096FF 100%);
        color: #ffffff;
        box-shadow: 0 8rpx 24rpx rgba(22, 119, 255, 0.3);
      }
    }
  }
}
</style>