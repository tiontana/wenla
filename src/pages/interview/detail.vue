<template>
  <view class="interview-detail-page">
    <NavBar title="面试详情" :showBack="true">
      <template #right>
        <text class="nav-edit" @click="handleEdit">编辑</text>
      </template>
    </NavBar>
    
    <scroll-view class="detail-content" scroll-y>
      <view class="detail-header">
        <view class="company-info">
          <view class="company-name">{{ detail.companyName }}</view>
          <view class="position">{{ detail.position }}</view>
        </view>
        <view class="status-tag" :style="{ background: statusBgColor, color: statusColor }">
          {{ statusLabel }}
        </view>
      </view>
      
      <view class="info-section">
        <view class="section-title">基本信息</view>
        
        <view class="info-item">
          <view class="info-label">面试官</view>
          <view class="info-value">{{ detail.interviewer }}</view>
        </view>
        
        <view class="info-item">
          <view class="info-label">面试类型</view>
          <view class="info-value">{{ typeLabel }}</view>
        </view>
        
        <view class="info-item">
          <view class="info-label">面试时间</view>
          <view class="info-value">{{ detail.startTime }} - {{ formatTime(detail.endTime) }}</view>
        </view>
        
        <view class="info-item">
          <view class="info-label">面试地点</view>
          <view class="info-value">{{ detail.location }}</view>
        </view>
        
        <view class="info-item">
          <view class="info-label">联系方式</view>
          <view class="info-value">
            <text>{{ detail.contactPhone }}</text>
            <text class="info-divider">|</text>
            <text>{{ detail.contactEmail }}</text>
          </view>
        </view>
        
        <view class="info-item">
          <view class="info-label">备注</view>
          <view class="info-value info-value-multi">{{ detail.remark }}</view>
        </view>
      </view>
      
      <view class="analysis-section" v-if="detail.analysis">
        <view class="section-title">面试分析</view>
        
        <view class="analysis-score">
          <view class="score-circle">
            <view class="score-num">{{ detail.analysis.totalScore }}</view>
            <view class="score-unit">分</view>
          </view>
          <view class="score-label">综合评分</view>
        </view>
        
        <view class="analysis-list">
          <view class="analysis-item">
            <view class="analysis-icon analysis-icon-good">✓</view>
            <view class="analysis-content">
              <view class="analysis-title">优势</view>
              <view class="analysis-items">
                <text v-for="(item, index) in detail.analysis.strengths" :key="index" class="analysis-tag">{{ item }}</text>
              </view>
            </view>
          </view>
          
          <view class="analysis-item">
            <view class="analysis-icon analysis-icon-bad">!</view>
            <view class="analysis-content">
              <view class="analysis-title">待改进</view>
              <view class="analysis-items">
                <text v-for="(item, index) in detail.analysis.weaknesses" :key="index" class="analysis-tag">{{ item }}</text>
              </view>
            </view>
          </view>
          
          <view class="analysis-item">
            <view class="analysis-icon analysis-icon-suggest">💡</view>
            <view class="analysis-content">
              <view class="analysis-title">改进建议</view>
              <view class="analysis-items">
                <text v-for="(item, index) in detail.analysis.suggestions" :key="index" class="analysis-tag">{{ item }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
      
      <view class="questions-section" v-if="detail.questions && detail.questions.length > 0">
        <view class="section-title">问答记录</view>
        
        <view class="question-card" v-for="(q, index) in detail.questions" :key="q.id">
          <view class="question-header">
            <view class="question-num">Q{{ index + 1 }}</view>
            <view class="question-score" :style="{ color: getScoreColor(q.score) }">
              {{ q.score }}分
            </view>
          </view>
          
          <view class="question-content">
            <view class="question-label">问题</view>
            <view class="question-text">{{ q.question }}</view>
          </view>
          
          <view class="answer-content">
            <view class="answer-label">我的回答</view>
            <view class="answer-text">{{ q.answer }}</view>
          </view>
          
          <view class="suggestion-content">
            <view class="suggestion-label">建议</view>
            <view class="suggestion-text">{{ q.suggestion }}</view>
          </view>
        </view>
      </view>
    </scroll-view>
    
    <view class="footer-action" v-if="detail.status === 'completed' && !detail.analysis">
      <view class="action-btn" @click="handleStartAnalysis">
        <text class="btn-icon">📊</text>
        <text class="btn-text">开启面试复盘</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import NavBar from '@/components/NavBar.vue'
import { interviewApi, type InterviewDetailResponse } from '@/api/interview'
import { InterviewStatus, InterviewType } from '@/utils/status'
import { Navigator } from '@/utils/navigator'

const detail = ref<InterviewDetailResponse>({} as InterviewDetailResponse)

const statusLabel = computed(() => InterviewStatus.getLabel(detail.value.status))
const statusColor = computed(() => InterviewStatus.getColor(detail.value.status))
const statusBgColor = computed(() => {
  const color = InterviewStatus.getColor(detail.value.status)
  if (color === '#FAAD14') return '#FFF0E6'
  if (color === '#1677FF') return '#E6F2FF'
  if (color === '#52C41A') return '#F6FFED'
  return '#F5F5F5'
})
const typeLabel = computed(() => InterviewType.getLabel(detail.value.type))

onMounted(async () => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  const id = currentPage?.options?.id || '1'
  
  const res = await interviewApi.getDetail(id)
  detail.value = res.data
})

const formatTime = (time?: string) => {
  if (!time) return ''
  return time.substring(11, 16)
}

const getScoreColor = (score: number) => {
  if (score >= 8) return '#52C41A'
  if (score >= 6) return '#FAAD14'
  return '#FF4D4F'
}

const handleEdit = () => {
  Navigator.toInterviewEdit(detail.value.id)
}

const handleStartAnalysis = () => {
  Navigator.toAnalysisLoading(detail.value.id)
}
</script>

<style lang="scss" scoped>
.interview-detail-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.detail-content {
  padding-top: calc(var(--status-bar-height, 44px) + 88rpx);
  padding-bottom: 48rpx;
  height: 100vh;
}

.footer-action {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 24rpx 32rpx;
  padding-bottom: calc(24rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  background: #ffffff;
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);
  
  .action-btn {
    height: 88rpx;
    background: linear-gradient(135deg, #1677FF 0%, #4096FF 100%);
    border-radius: 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12rpx;
    
    .btn-icon {
      font-size: 32rpx;
    }
    
    .btn-text {
      font-size: 32rpx;
      font-weight: 600;
      color: #ffffff;
    }
  }
}

.nav-edit {
  font-size: 28rpx;
  color: #1677FF;
}

.detail-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 24rpx;
  background: linear-gradient(135deg, #1677FF 0%, #4096FF 100%);
  color: #ffffff;
  
  .company-info {
    .company-name {
      font-size: 40rpx;
      font-weight: 700;
      margin-bottom: 8rpx;
    }
    
    .position {
      font-size: 28rpx;
      opacity: 0.9;
    }
  }
  
  .status-tag {
    padding: 8rpx 20rpx;
    border-radius: 8rpx;
    font-size: 24rpx;
    font-weight: 500;
  }
}

.info-section,
.analysis-section,
.questions-section {
  margin: 16rpx;
  background: #ffffff;
  border-radius: 16rpx;
  padding: 24rpx;
  
  .section-title {
    font-size: 32rpx;
    font-weight: 600;
    color: #1A1A1A;
    margin-bottom: 24rpx;
    padding-bottom: 16rpx;
    border-bottom: 1rpx solid #F0F0F0;
  }
  
  .info-item {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 16rpx 0;
    
    .info-label {
      font-size: 28rpx;
      color: #999999;
      width: 160rpx;
      flex-shrink: 0;
    }
    
    .info-value {
      font-size: 28rpx;
      color: #1A1A1A;
      flex: 1;
      text-align: right;
      
      &.info-value-multi {
        text-align: left;
        line-height: 1.6;
      }
      
      .info-divider {
        margin: 0 16rpx;
        color: #CCCCCC;
      }
    }
  }
}

.analysis-section {
  .analysis-score {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 32rpx;
    
    .score-circle {
      width: 160rpx;
      height: 160rpx;
      background: linear-gradient(135deg, #1677FF 0%, #4096FF 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 16rpx;
      
      .score-num {
        font-size: 56rpx;
        font-weight: 700;
        color: #ffffff;
      }
      
      .score-unit {
        font-size: 24rpx;
        color: #ffffff;
        margin-left: 8rpx;
      }
    }
    
    .score-label {
      font-size: 28rpx;
      color: #999999;
    }
  }
  
  .analysis-list {
    .analysis-item {
      display: flex;
      gap: 16rpx;
      padding: 20rpx 0;
      
      &:not(:last-child) {
        border-bottom: 1rpx solid #F5F5F5;
      }
      
      .analysis-icon {
        width: 48rpx;
        height: 48rpx;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24rpx;
        flex-shrink: 0;
        
        &.analysis-icon-good {
          background: #F6FFED;
          color: #52C41A;
        }
        
        &.analysis-icon-bad {
          background: #FFF2E8;
          color: #FA8C16;
        }
        
        &.analysis-icon-suggest {
          background: #E6F2FF;
          color: #1677FF;
        }
      }
      
      .analysis-content {
        flex: 1;
        
        .analysis-title {
          font-size: 28rpx;
          font-weight: 600;
          color: #1A1A1A;
          margin-bottom: 12rpx;
        }
        
        .analysis-items {
          display: flex;
          flex-wrap: wrap;
          gap: 12rpx;
          
          .analysis-tag {
            padding: 8rpx 16rpx;
            background: #F5F5F5;
            border-radius: 8rpx;
            font-size: 24rpx;
            color: #666666;
          }
        }
      }
    }
  }
}

.questions-section {
  .question-card {
    padding: 24rpx;
    background: linear-gradient(135deg, rgba(22, 119, 255, 0.03) 0%, rgba(64, 150, 255, 0.03) 100%);
    border: 1rpx solid rgba(22, 119, 255, 0.1);
    border-radius: 16rpx;
    margin-bottom: 20rpx;
    box-shadow: 0 4rpx 16rpx rgba(22, 119, 255, 0.05);
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .question-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20rpx;
      padding-bottom: 16rpx;
      border-bottom: 1rpx dashed rgba(22, 119, 255, 0.15);
      
      .question-num {
        font-size: 30rpx;
        font-weight: 600;
        color: #1677FF;
        background: rgba(22, 119, 255, 0.1);
        padding: 8rpx 20rpx;
        border-radius: 8rpx;
      }
      
      .question-score {
        font-size: 30rpx;
        font-weight: 600;
      }
    }
    
    .question-content,
    .answer-content,
    .suggestion-content {
      margin-bottom: 20rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .question-label,
      .answer-label,
      .suggestion-label {
        font-size: 24rpx;
        color: #1677FF;
        margin-bottom: 12rpx;
        font-weight: 500;
        display: flex;
        align-items: center;
        
        &::before {
          content: '';
          width: 6rpx;
          height: 20rpx;
          background: #1677FF;
          border-radius: 3rpx;
          margin-right: 12rpx;
        }
      }
      
      .question-text {
        font-size: 30rpx;
        color: #1A1A1A;
        line-height: 1.8;
      }
      
      .answer-text {
        font-size: 28rpx;
        color: #1A1A1A;
        line-height: 1.8;
        padding: 20rpx;
        background: rgba(82, 196, 26, 0.08);
        border-radius: 12rpx;
        border-left: 6rpx solid #52C41A;
      }
      
      .suggestion-text {
        font-size: 28rpx;
        color: #52C41A;
        line-height: 1.8;
        padding: 20rpx;
        background: rgba(22, 119, 255, 0.05);
        border-radius: 12rpx;
        border-left: 6rpx solid #1677FF;
      }
    }
  }
}
</style>