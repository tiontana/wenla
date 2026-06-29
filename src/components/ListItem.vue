<template>
  <view class="list-item" :class="{ 'has-border': showBorder }" @click="handleClick">
    <view class="item-content">
      <view class="item-main">
        <view class="item-title">{{ title }}</view>
        <view class="item-subtitle" v-if="subtitle">{{ subtitle }}</view>
        
        <view class="item-meta" v-if="hasMeta">
          <view class="meta-item" v-if="metaLeft">
            <text class="meta-icon" v-if="metaLeftIcon">{{ metaLeftIcon }}</text>
            <text class="meta-text">{{ metaLeft }}</text>
          </view>
          <view class="meta-item" v-if="metaRight">
            <text class="meta-icon" v-if="metaRightIcon">{{ metaRightIcon }}</text>
            <text class="meta-text">{{ metaRight }}</text>
          </view>
        </view>
        
        <view class="item-tags" v-if="tags.length > 0">
          <view 
            v-for="(tag, index) in tags" 
            :key="index" 
            class="tag" 
            :class="[`tag-${tag.type}`]"
            :style="tag.style"
          >
            {{ tag.text }}
          </view>
        </view>
      </view>
      
      <view class="item-arrow" v-if="showArrow">›</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface TagItem {
  text: string
  type?: 'default' | 'primary' | 'success' | 'warning' | 'danger'
  style?: Record<string, string>
}

const props = withDefaults(defineProps<{
  title: string
  subtitle?: string
  metaLeft?: string
  metaLeftIcon?: string
  metaRight?: string
  metaRightIcon?: string
  tags?: TagItem[]
  showBorder?: boolean
  showArrow?: boolean
}>(), {
  subtitle: '',
  metaLeft: '',
  metaLeftIcon: '',
  metaRight: '',
  metaRightIcon: '',
  tags: () => [],
  showBorder: true,
  showArrow: true
})

const emit = defineEmits<{
  (e: 'click'): void
}>()

const hasMeta = computed(() => props.metaLeft || props.metaRight)

const handleClick = () => {
  emit('click')
}
</script>

<style lang="scss" scoped>
.list-item {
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
  
  .item-content {
    padding: 28rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .item-main {
    flex: 1;
    
    .item-title {
      font-size: 32rpx;
      font-weight: 600;
      color: #1A1A1A;
      margin-bottom: 10rpx;
    }
    
    .item-subtitle {
      font-size: 26rpx;
      color: #666666;
      margin-bottom: 18rpx;
    }
    
    .item-meta {
      display: flex;
      gap: 32rpx;
      margin-bottom: 18rpx;
      
      .meta-item {
        display: flex;
        align-items: center;
        gap: 8rpx;
        
        .meta-icon {
          font-size: 24rpx;
        }
        
        .meta-text {
          font-size: 24rpx;
          color: #999999;
        }
      }
    }
    
    .item-tags {
      display: flex;
      gap: 12rpx;
      
      .tag {
        padding: 8rpx 18rpx;
        border-radius: 10rpx;
        font-size: 22rpx;
        
        &.tag-default {
          background: #F0F2F5;
          color: #666666;
        }
        
        &.tag-primary {
          background: #E6F7FF;
          color: #1677FF;
          font-weight: 500;
        }
        
        &.tag-success {
          background: #F6FFED;
          color: #52C41A;
          font-weight: 500;
        }
        
        &.tag-warning {
          background: #FFF7E6;
          color: #FAAD14;
          font-weight: 500;
        }
        
        &.tag-danger {
          background: #FFF1F0;
          color: #FF4D4F;
          font-weight: 500;
        }
      }
    }
  }
  
  .item-arrow {
    padding-left: 16rpx;
    font-size: 36rpx;
    color: #CCCCCC;
    font-weight: 300;
  }
}
</style>
