<template>
  <view class="analysis-page">
    <NavBar title="分析" :showBack="false" />
    
    <scroll-view class="analysis-content" scroll-y v-if="!isEmpty">
      <view class="list-header">
        <text class="header-title">我的复盘</text>
        <text class="header-count">共 {{ analysisList.length }} 份</text>
      </view>
      
      <view class="analysis-list">
        <view 
          class="analysis-card" 
          v-for="item in analysisList" 
          :key="item.id"
          @click="handleCardClick(item.id)"
        >
          <view class="card-left">
            <view class="company-name">{{ item.companyName }}</view>
            <view class="position">{{ item.position }}</view>
            <view class="card-info">
              <view class="info-item">
                <text class="info-icon">📅</text>
                <text class="info-text">{{ formatTime(item.startTime) }}</text>
              </view>
              <view class="info-item">
                <text class="info-icon">⏱</text>
                <text class="info-text">{{ item.round }}</text>
              </view>
            </view>
            <view class="card-tags">
              <view class="tag tag-score">
                <text class="score-num">{{ item.score || 78 }}</text>
                <text class="score-unit">分</text>
              </view>
              <view class="tag tag-type">{{ item.type }}</view>
            </view>
          </view>
          
          <view class="card-right">
            <view class="score-ring">
              <view class="score-ring-inner">
                <text class="score-percent">{{ item.score || 78 }}</text>
              </view>
            </view>
            <view class="card-arrow">›</view>
          </view>
        </view>
      </view>
    </scroll-view>
    
    <view class="empty-content" v-else>
      <image 
        class="empty-illustration" 
        src="https://prototype-prod-1254106194.cos.ap-beijing.myqcloud.com/calicat/file/ai/canvas/image/2022180639610966016.jpg"
        mode="aspectFit"
      />
      
      <view class="empty-title">综合分析即将解锁</view>
      <view class="empty-desc">再完成 {{ 3 - completedCount }} 场复盘即可查看能力画像</view>
      
      <view class="progress-section">
        <view class="progress-header">
          <text class="progress-text">已完成 {{ completedCount }}/3 场</text>
          <text class="progress-percent">{{ Math.round(completedCount / 3 * 100) }}%</text>
        </view>
        <view class="progress-bar">
          <view class="progress-fill" :style="{ width: (completedCount / 3 * 100) + '%' }"></view>
        </view>
      </view>
      
      <view class="add-btn" @click="handleAddInterview">
        <text class="add-icon">+</text>
        <text class="add-text">去添加面试</text>
      </view>
      
      <view class="version-tip">
        <view class="tip-title">完整版将包含：</view>
        <view class="tip-content">综合评价 · 技能雷达 · 发展推荐 · 优化建议</view>
      </view>
    </view>
    
    <TabBar current="analysis" @change="handleTabBarChange" />
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import NavBar from '@/components/NavBar.vue'
import TabBar from '@/components/TabBar.vue'
import { interviewApi } from '@/api/interview'
import { Navigator } from '@/utils/navigator'
import { onShow } from '@dcloudio/uni-app'

const analysisList = ref<any[]>([])
const completedCount = ref(1)

const isEmpty = computed(() => analysisList.value.length === 0)

const loadData = async () => {
  const res = await interviewApi.getList({
    page: 1,
    pageSize: 100,
    status: 'completed'
  })
  
  analysisList.value = res.data.list.map((item: any) => ({
    ...item,
    score: Math.floor(Math.random() * 30) + 70,
    round: item.round === 'first' ? '初面' : item.round === 'second' ? '复面' : '终面',
    type: item.type === 'online' ? '线上' : item.type === 'offline' ? '线下' : '电话'
  }))
  
  completedCount.value = Math.min(analysisList.value.length, 3)
}

onMounted(() => {
  loadData()
})

onShow(() => {
  loadData()
})

const formatTime = (time: string) => {
  return time.substring(5, 10)
}

const handleCardClick = (id: string) => {
  Navigator.toAnalysisDetail(id)
}

const handleAddInterview = () => {
  Navigator.toInterviewEdit()
}

const handleTabBarChange = (key: 'home' | 'analysis' | 'profile') => {
  Navigator.switchTab(key)
}
</script>

<style lang="scss" scoped>
.analysis-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.analysis-content {
  padding-top: calc(var(--status-bar-height, 44px) + 88rpx);
  padding-bottom: calc(112rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(112rpx + env(safe-area-inset-bottom));
  height: 100vh;
}

.list-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 24rpx 32rpx 16rpx;
  
  .header-title {
    font-size: 32rpx;
    font-weight: 600;
    color: #1A1A1A;
  }
  
  .header-count {
    font-size: 24rpx;
    color: #999999;
  }
}

.analysis-list {
  padding: 0 16rpx;
  
  .analysis-card {
    background: #ffffff;
    border-radius: 16rpx;
    padding: 28rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16rpx;
    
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
        align-items: center;
        
        .tag {
          padding: 8rpx 18rpx;
          border-radius: 10rpx;
          font-size: 22rpx;
          
          &.tag-score {
            background: linear-gradient(135deg, #E6F2FF 0%, #B3D8FF 100%);
            display: flex;
            align-items: baseline;
            gap: 4rpx;
            
            .score-num {
              font-size: 28rpx;
              font-weight: 700;
              color: #1677FF;
            }
            
            .score-unit {
              font-size: 20rpx;
              color: #1677FF;
            }
          }
          
          &.tag-type {
            background: #F0F2F5;
            color: #666666;
          }
        }
      }
    }
    
    .card-right {
      display: flex;
      align-items: center;
      gap: 16rpx;
      
      .score-ring {
        width: 80rpx;
        height: 80rpx;
        background: linear-gradient(135deg, #E6F2FF 0%, #B3D8FF 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        
        .score-ring-inner {
          width: 60rpx;
          height: 60rpx;
          background: #ffffff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          
          .score-percent {
            font-size: 24rpx;
            font-weight: 700;
            color: #1677FF;
          }
        }
      }
      
      .card-arrow {
        font-size: 36rpx;
        color: #CCCCCC;
        font-weight: 300;
      }
    }
  }
}

.empty-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 120rpx;
  padding-left: 32rpx;
  padding-right: 32rpx;
  padding-bottom: calc(112rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(112rpx + env(safe-area-inset-bottom));
  
  .empty-illustration {
    width: 362rpx;
    height: 360rpx;
  }
  
  .empty-title {
    margin-top: 48rpx;
    font-size: 36rpx;
    font-weight: 600;
    color: #1A1A1A;
    line-height: 1.2;
  }
  
  .empty-desc {
    margin-top: 16rpx;
    font-size: 28rpx;
    color: #999999;
    line-height: 1.2;
  }
  
  .progress-section {
    margin-top: 48rpx;
    width: 560rpx;
    
    .progress-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20rpx;
      
      .progress-text {
        font-size: 26rpx;
        font-weight: 500;
        color: #333333;
      }
      
      .progress-percent {
        font-size: 26rpx;
        font-weight: 500;
        color: #1677FF;
      }
    }
    
    .progress-bar {
      width: 100%;
      height: 16rpx;
      background: #EEEEEE;
      border-radius: 8rpx;
      overflow: hidden;
      
      .progress-fill {
        height: 100%;
        background: #1677FF;
        border-radius: 8rpx;
        transition: width 0.3s ease;
      }
    }
  }
  
  .add-btn {
    margin-top: 64rpx;
    height: 88rpx;
    padding-left: 64rpx;
    padding-right: 64rpx;
    background: #1677FF;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8rpx;
    
    .add-icon {
      font-size: 40rpx;
      color: #FFFFFF;
      font-weight: 300;
    }
    
    .add-text {
      font-size: 28rpx;
      font-weight: 500;
      color: #FFFFFF;
      line-height: 1.2;
    }
  }
  
  .version-tip {
    margin-top: 80rpx;
    text-align: center;
    opacity: 0.4;
    
    .tip-title {
      font-size: 24rpx;
      color: #BBBBBB;
      line-height: 1.2;
      margin-bottom: 8rpx;
    }
    
    .tip-content {
      font-size: 24rpx;
      color: #BBBBBB;
      line-height: 1.2;
    }
  }
}
</style>
