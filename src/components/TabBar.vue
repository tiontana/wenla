<template>
  <view class="tab-bar">
    <view class="tab-divider"></view>
    <view 
      v-for="item in tabs" 
      :key="item.key"
      class="tab-item"
      :class="{ 'tab-item-active': current === item.key }"
      @click="handleClick(item.key)"
    >
      <view class="tab-icon">
        <image v-if="item.iconImage" class="tab-icon-img" :src="item.iconImage" mode="aspectFit" />
        <text v-else class="ri" :class="item.icon"></text>
      </view>
      <view class="tab-label">{{ item.label }}</view>
    </view>
  </view>
</template>

<script setup lang="ts">
type TabKey = 'home' | 'analysis' | 'profile'

interface TabItem {
  key: TabKey
  label: string
  icon: string
  iconImage?: string
}

const props = withDefaults(defineProps<{
  current?: TabKey
}>(), {
  current: 'home'
})

const emit = defineEmits<{
  (e: 'change', key: TabKey): void
}>()

const tabs: TabItem[] = [
  {
    key: 'home',
    label: '面试',
    icon: 'ri-file-list-3-line'
  },
  {
    key: 'analysis',
    label: '分析',
    icon: 'ri-bar-chart-box-line'
  },
  {
    key: 'profile',
    label: '我的',
    icon: 'ri-user-3-line'
  }
]

const handleClick = (key: TabKey) => {
  if (key !== props.current) {
    emit('change', key)
  }
}
</script>

<style lang="scss" scoped>
.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: calc(112rpx + constant(safe-area-inset-bottom));
  height: calc(112rpx + env(safe-area-inset-bottom));
  display: flex;
  justify-content: space-around;
  align-items: flex-start;
  padding-top: 12rpx;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
  background: #ffffff;
  z-index: 100;
  touch-action: none;
}

.tab-divider {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1rpx;
  background: #EBEBEB;
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  
  .tab-icon {
    height: 48rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 4rpx;
    
    .ri {
      font-size: 44rpx;
      color: #999999;
    }
    
    .tab-icon-img {
      width: 44rpx;
      height: 44rpx;
    }
  }
  
  .tab-label {
    font-size: 20rpx;
    color: #999999;
    font-family: 'SourceHanSans-Regular', sans-serif;
  }
  
  &.tab-item-active {
    .tab-icon .ri {
      color: #1677FF;
    }
    
    .tab-label {
      color: #1677FF;
      font-weight: 500;
      font-family: 'SourceHanSans-Medium', sans-serif;
    }
  }
}
</style>
