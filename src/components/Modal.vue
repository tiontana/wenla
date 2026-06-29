<template>
  <view class="modal" :class="{ 'is-show': visible }">
    <view class="modal-mask" @click="$emit('close')"></view>
    <view class="modal-content">
      <view class="modal-header">
        <text class="modal-title">{{ title }}</text>
      </view>
      <view class="modal-body">
        <slot></slot>
      </view>
      <view class="modal-footer" v-if="showFooter">
        <view class="modal-btn modal-btn-cancel" @click="$emit('close')">{{ cancelText }}</view>
        <view class="modal-btn modal-btn-confirm" @click="$emit('confirm')">{{ confirmText }}</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  visible: boolean
  title?: string
  showFooter?: boolean
  cancelText?: string
  confirmText?: string
}>(), {
  title: '提示',
  showFooter: true,
  cancelText: '取消',
  confirmText: '确认'
})

defineEmits<{
  (e: 'close'): void
  (e: 'confirm'): void
}>()
</script>

<style lang="scss" scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  pointer-events: none;
  
  &.is-show {
    pointer-events: auto;
    
    .modal-content {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }
    
    .modal-mask {
      opacity: 1;
    }
  }
  
  .modal-mask {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    opacity: 0;
    transition: opacity 0.3s;
  }
  
  .modal-content {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0.9);
    width: 600rpx;
    background: #ffffff;
    border-radius: 24rpx;
    opacity: 0;
    transition: all 0.3s;
    overflow: hidden;
  }
  
  .modal-header {
    padding: 32rpx;
    text-align: center;
    
    .modal-title {
      font-size: 34rpx;
      font-weight: 600;
      color: #1A1A1A;
    }
  }
  
  .modal-body {
    padding: 0 48rpx 32rpx;
    font-size: 28rpx;
    color: #666666;
    line-height: 1.8;
  }
  
  .modal-footer {
    display: flex;
    border-top: 1rpx solid #F0F0F0;
    
    .modal-btn {
      flex: 1;
      height: 96rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32rpx;
      font-weight: 500;
      
      &.modal-btn-cancel {
        color: #666666;
        border-right: 1rpx solid #F0F0F0;
      }
      
      &.modal-btn-confirm {
        color: #1677FF;
      }
    }
  }
}
</style>