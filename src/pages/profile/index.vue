<template>
  <view class="profile-page">
    <NavBar title="我的" :showBack="false" />
    
    <scroll-view class="profile-content" scroll-y>
      <!-- 用户信息区 -->
      <view class="user-section">
        <view class="user-card">
          <view class="user-avatar">
            <text class="avatar-icon ri ri-user-line"></text>
          </view>
          <view class="user-info">
            <view class="user-name">{{ userInfo.name }}</view>
            <view class="user-stats">
              <text class="stats-icon ri ri-briefcase-line"></text>
              <text class="stats-text">累计复盘 {{ userInfo.totalReviews }} 场</text>
            </view>
          </view>
          <text class="user-arrow ri ri-arrow-right-s-line"></text>
        </view>
      </view>
      
      <!-- 功能列表 -->
      <view class="menu-section">
        <!-- 简历库 - 可点击 -->
        <view class="menu-item" @click="handleMenuClick('resume')">
          <view class="menu-item-left">
            <view class="menu-icon-box">
              <text class="menu-icon ri ri-file-user-line"></text>
            </view>
            <text class="menu-title">简历库</text>
          </view>
          <text class="menu-arrow ri ri-arrow-right-s-line"></text>
        </view>
        
        <!-- 目标池 - 即将上线 -->
        <view class="menu-item menu-item-disabled">
          <view class="menu-item-left">
            <view class="menu-icon-box menu-icon-box-disabled">
              <text class="menu-icon menu-icon-disabled ri ri-marketing-board-line"></text>
            </view>
            <text class="menu-title menu-title-disabled">目标池</text>
          </view>
          <view class="menu-item-right">
            <view class="coming-soon-tag">即将上线</view>
            <text class="menu-arrow menu-arrow-disabled ri ri-arrow-right-s-line"></text>
          </view>
        </view>
        
        <!-- 标签库 - 即将上线 -->
        <view class="menu-item menu-item-disabled">
          <view class="menu-item-left">
            <view class="menu-icon-box menu-icon-box-disabled">
              <text class="menu-icon menu-icon-disabled ri ri-lock-line"></text>
            </view>
            <text class="menu-title menu-title-disabled">标签库</text>
          </view>
          <view class="menu-item-right">
            <view class="coming-soon-tag">即将上线</view>
            <text class="menu-arrow menu-arrow-disabled ri ri-arrow-right-s-line"></text>
          </view>
        </view>
        
        <!-- 设置 -->
        <view class="menu-item" @click="handleMenuClick('settings')">
          <view class="menu-item-left">
            <view class="menu-icon-box menu-icon-box-gray">
              <text class="menu-icon menu-icon-gray ri ri-settings-line"></text>
            </view>
            <text class="menu-title">设置</text>
          </view>
          <text class="menu-arrow ri ri-arrow-right-s-line"></text>
        </view>
      </view>
    </scroll-view>
    
    <TabBar current="profile" @change="handleTabBarChange" />
  </view>
</template>

<script setup lang="ts">
import NavBar from '@/components/NavBar.vue'
import TabBar from '@/components/TabBar.vue'
import { Navigator } from '@/utils/navigator'
import { Storage } from '@/utils/storage'

const userInfo = {
  name: '微信用户',
  totalReviews: 0
}

// 加载用户统计
const loadUserStats = () => {
  const interviews = Storage.getInterviewList()
  userInfo.totalReviews = interviews.length
}

loadUserStats()

const handleMenuClick = (key: string) => {
  switch (key) {
    case 'resume':
      Navigator.toResumeList()
      break
    case 'settings':
      Navigator.toSettings()
      break
  }
}

const handleTabBarChange = (key: 'home' | 'analysis' | 'profile') => {
  Navigator.switchTab(key)
}
</script>

<style lang="scss" scoped>
.profile-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.profile-content {
  padding-top: calc(var(--status-bar-height, 44px) + 88rpx);
  padding-bottom: calc(112rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(112rpx + env(safe-area-inset-bottom));
  height: 100vh;
  box-sizing: border-box;
}

.user-section {
  margin: 0 16rpx 16rpx;
}

.user-card {
  display: flex;
  align-items: center;
  background: #ffffff;
  border-radius: 16rpx;
  padding: 40rpx 32rpx;
}

.user-avatar {
  width: 112rpx;
  height: 112rpx;
  background: rgba(230, 242, 255, 1);
  border-radius: 56rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .avatar-icon {
    font-size: 56rpx;
    color: #1677FF;
  }
}

.user-info {
  flex: 1;
  margin-left: 28rpx;
  
  .user-name {
    font-size: 36rpx;
    font-weight: 600;
    color: #1A1A1A;
    font-family: 'SourceHanSans-SemiBold', sans-serif;
    display: block;
    margin-bottom: 8rpx;
  }
  
  .user-stats {
    display: flex;
    align-items: center;
    
    .stats-icon {
      font-size: 28rpx;
      color: #999999;
      margin-right: 8rpx;
    }
    
    .stats-text {
      font-size: 26rpx;
      color: #999999;
      font-family: 'SourceHanSans-Regular', sans-serif;
    }
  }
}

.user-arrow {
  font-size: 40rpx;
  color: #CCCCCC;
}

.menu-section {
  margin: 0 16rpx;
  background: #ffffff;
  border-radius: 16rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  
  &:not(:last-child) {
    border-bottom: 1rpx solid #F5F5F5;
  }
  
  &.menu-item-disabled {
    opacity: 0.5;
  }
}

.menu-item-left {
  display: flex;
  align-items: center;
}

.menu-item-right {
  display: flex;
  align-items: center;
}

.menu-icon-box {
  width: 72rpx;
  height: 72rpx;
  background: rgba(230, 242, 255, 1);
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .menu-icon {
    font-size: 40rpx;
    color: #1677FF;
  }
  
  &.menu-icon-box-disabled {
    background: rgba(240, 240, 240, 1);
    
    .menu-icon-disabled {
      color: #BBBBBB;
    }
  }
  
  &.menu-icon-box-gray {
    background: rgba(245, 245, 245, 1);
    
    .menu-icon-gray {
      color: #666666;
    }
  }
}

.menu-title {
  font-size: 30rpx;
  color: #333333;
  font-family: 'SourceHanSans-Medium', sans-serif;
  margin-left: 24rpx;
  
  &.menu-title-disabled {
    color: #BBBBBB;
  }
}

.menu-arrow {
  font-size: 40rpx;
  color: #CCCCCC;
  
  &.menu-arrow-disabled {
    color: #CCCCCC;
  }
}

.coming-soon-tag {
  padding: 4rpx 12rpx;
  background: rgba(232, 232, 232, 1);
  border-radius: 8rpx;
  font-size: 20rpx;
  color: #BBBBBB;
  font-family: 'SourceHanSans-Regular', sans-serif;
  margin-right: 12rpx;
}
</style>
