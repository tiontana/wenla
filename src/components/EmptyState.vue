<template>
  <view class="empty-state">
    <view class="empty-icon-wrapper" v-if="!image">
      <text class="empty-icon">📝</text>
    </view>
    <image class="empty-image" v-else :src="image" mode="aspectFit" />
    <view class="empty-title">{{ title }}</view>
    <view class="empty-desc">{{ desc }}</view>
  </view>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  desc?: string
  image?: string
}>(), {
  title: '暂无面试记录',
  desc: '添加第一场面试复盘吧',
  image: ''
})
</script>

<style lang="scss" scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40rpx 32rpx 32rpx;
  flex: 1;
}

.empty-icon-wrapper {
  width: 120rpx;
  height: 120rpx;
  background: #F5F5F5;
  border-radius: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 32rpx;
}

.empty-icon {
  font-size: 60rpx;
}

.empty-image {
  width: 560rpx;
  height: 440rpx;
  margin-bottom: 32rpx;
}

.empty-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333333;
  margin-bottom: 16rpx;
}

.empty-desc {
  font-size: 28rpx;
  color: #999999;
}
</style>
