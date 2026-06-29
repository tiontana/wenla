<template>
  <view class="interview-edit-page">
    <NavBar :title="isEdit ? '编辑面试' : '添加面试'" :showBack="true" />
    
    <StepBar :current="currentStep" />
    
    <scroll-view class="edit-content" scroll-y>
      <view v-if="currentStep === 0" class="form-area">
        <view class="form-card">
          <view class="form-label-row">
            <text class="required-mark">*</text>
            <text class="form-label">公司名称</text>
          </view>
          <view class="spacer-8"></view>
          <view class="input-wrapper" :class="{ 'input-focus': companyFocus }">
            <input 
              class="form-input" 
              type="text" 
              placeholder="如：字节跳动"
              placeholder-class="input-placeholder"
              v-model="form.companyName"
              :maxlength="20"
              @focus="companyFocus = true"
              @blur="companyFocus = false"
            />
            <view class="char-count">{{ form.companyName.length }}/20</view>
          </view>
        </view>
        
        <view class="card-gap"></view>
        
        <view class="form-card">
          <view class="form-label-row">
            <text class="required-mark">*</text>
            <text class="form-label">岗位名称</text>
          </view>
          <view class="spacer-8"></view>
          <view class="input-wrapper" :class="{ 'input-focus': positionFocus }">
            <input 
              class="form-input" 
              type="text" 
              placeholder="如：前端开发工程师"
              placeholder-class="input-placeholder"
              v-model="form.position"
              :maxlength="15"
              @focus="positionFocus = true"
              @blur="positionFocus = false"
            />
            <view class="char-count">{{ form.position.length }}/15</view>
          </view>
        </view>
        
        <view class="card-gap"></view>
        
        <view class="form-card">
          <view class="form-label-row">
            <text class="required-mark">*</text>
            <text class="form-label">面试轮次</text>
          </view>
          <view class="spacer-8"></view>
          <view class="radio-group">
            <view 
              v-for="round in roundOptions" 
              :key="round.value"
              class="radio-item"
              :class="{ 'radio-active': form.round === round.value }"
              @click="form.round = round.value"
            >
              <text class="radio-text" :class="{ 'radio-text-active': form.round === round.value }">{{ round.label }}</text>
            </view>
          </view>
        </view>
        
        <view class="card-gap"></view>
        
        <view class="form-card">
          <view class="form-label-row">
            <text class="required-mark">*</text>
            <text class="form-label">面试日期</text>
          </view>
          <view class="spacer-8"></view>
          <picker mode="date" :value="form.interviewDate" @change="handleDateChange">
            <view class="date-picker" :class="{ 'has-value': form.interviewDate }">
              <text :class="{ 'date-placeholder': !form.interviewDate }">
                {{ form.interviewDate || '请选择面试日期' }}
              </text>
              <text class="ri ri-calendar-line date-icon"></text>
            </view>
          </picker>
        </view>
        
        <view class="card-gap"></view>
        
        <view class="form-card form-card-disabled">
          <view class="form-label-row">
            <text class="form-label">备注</text>
            <view class="coming-soon-tag">即将上线</view>
          </view>
          <view class="spacer-8"></view>
          <view class="textarea-disabled">
            <text class="textarea-placeholder">请输入备注补充说明</text>
          </view>
        </view>
      </view>
      
      <view v-else-if="currentStep === 1" class="form-area">
        <view 
          v-for="(qa, index) in qaList" 
          :key="qa.id"
          class="qa-group"
        >
          <view class="qa-header">
            <text class="qa-title">第{{ index + 1 }}组问答</text>
            <view 
              v-if="qaList.length > 1" 
              class="qa-delete-btn"
              @click="handleDeleteQA(qa.id)"
            >
              <text class="ri ri-delete-bin-line qa-delete-icon"></text>
              <text class="qa-delete-text">删除本组</text>
            </view>
          </view>
          
          <view class="card-gap"></view>
          
          <view class="form-card">
            <view class="form-label-row">
              <text class="required-mark">*</text>
              <text class="form-label">面试官问题</text>
            </view>
            <view class="spacer-8"></view>
            <view class="textarea-wrapper" :class="{ 'textarea-focus': qa.questionFocus }">
              <textarea 
                class="form-textarea" 
                placeholder="请输入面试官的问题"
                placeholder-class="textarea-placeholder"
                v-model="qa.question"
                :maxlength="300"
                @focus="qa.questionFocus = true"
                @blur="qa.questionFocus = false"
              />
              <view class="char-count">{{ qa.question.length }}/300</view>
            </view>
          </view>
          
          <view class="card-gap"></view>
          
          <view class="form-card">
            <view class="form-label-row">
              <text class="required-mark">*</text>
              <text class="form-label">我的回答</text>
            </view>
            <view class="spacer-8"></view>
            <view class="textarea-wrapper" :class="{ 'textarea-focus': qa.answerFocus }">
              <textarea 
                class="form-textarea form-textarea-tall" 
                placeholder="请输入你的回答"
                placeholder-class="textarea-placeholder"
                v-model="qa.answer"
                :maxlength="1500"
                @focus="qa.answerFocus = true"
                @blur="qa.answerFocus = false"
              />
              <view class="char-count">{{ qa.answer.length }}/1500</view>
            </view>
          </view>
        </view>
        
        <view class="add-qa-btn" @click="handleAddQA">
          <text class="ri ri-add-line add-qa-icon"></text>
          <text class="add-qa-text">添加一组问答</text>
        </view>
      </view>
      
      <view v-else-if="currentStep === 2" class="form-area">
        <!-- 关联简历卡片 -->
        <view class="form-card">
          <view class="form-label-row">
            <text class="form-label">关联简历</text>
          </view>
          <view class="spacer-8"></view>
          <view class="resume-card" @click="goToSelectResume">
            <view v-if="selectedResume" class="resume-info">
              <view class="resume-name">{{ selectedResume.name }}</view>
              <view class="resume-detail">{{ selectedResume.position }} · {{ selectedResume.experience }}</view>
            </view>
            <view v-else class="resume-empty">
              <text class="resume-empty-icon ri ri-file-add-line"></text>
              <text class="resume-empty-text">点击选择/更换简历</text>
            </view>
            <text class="resume-arrow ri ri-arrow-right-s-line"></text>
          </view>
        </view>
        
        <view class="card-gap"></view>
        
        <!-- 岗位JD -->
        <view class="form-card">
          <view class="form-label-row">
            <text class="required-mark">*</text>
            <text class="form-label">岗位JD</text>
          </view>
          <view class="spacer-8"></view>
          <view class="textarea-wrapper" :class="{ 'textarea-focus': jdFocus }">
            <textarea 
              class="form-textarea form-textarea-tall"
              placeholder="请输入岗位JD补充说明"
              placeholder-class="textarea-placeholder"
              v-model="form.jobDescription"
              :maxlength="5000"
              @focus="jdFocus = true"
              @blur="jdFocus = false"
            />
            <view class="char-count">{{ form.jobDescription.length }}/5000</view>
          </view>
        </view>
      </view>
      
      <view v-else-if="currentStep === 3" class="form-area">
        <!-- 基础信息卡片 -->
        <view class="confirm-card">
          <view class="confirm-card-header">
            <view class="confirm-card-title">
              <text class="card-title-icon ri ri-file-list-3-line"></text>
              <text class="card-title-text">基础信息</text>
            </view>
            <text class="card-edit-btn" @click="goToEditStep(0)">编辑</text>
          </view>
          <view class="confirm-card-body">
            <view class="info-company">{{ form.companyName || '未填写' }}</view>
            <view class="info-sub">
              <text class="info-position">{{ form.position || '未填写' }} · {{ roundLabel }}</text>
              <text class="info-date">{{ form.interviewDate || '未选择' }}</text>
            </view>
          </view>
        </view>
        
        <view class="card-gap"></view>
        
        <!-- 面试问答内容卡片 -->
        <view class="confirm-card">
          <view class="confirm-card-header">
            <view class="confirm-card-title">
              <text class="card-title-icon ri ri-chat-3-line"></text>
              <text class="card-title-text">面试问答内容</text>
            </view>
            <text class="card-edit-btn" @click="goToEditStep(1)">编辑</text>
          </view>
          <view class="confirm-card-body">
            <view class="qa-source">录入方式：手动填写</view>
            <view class="qa-divider"></view>
            <view class="qa-toggle-row">
              <text class="qa-count">共{{ qaList.length }}组问答</text>
              <view class="qa-toggle-btn" @click="qaExpanded = !qaExpanded">
                <text class="toggle-text">{{ qaExpanded ? '收起全部' : '展开全部' }}</text>
                <text class="toggle-arrow ri ri-arrow-down-s-line" :class="{ 'rotated': qaExpanded }"></text>
              </view>
            </view>
            <view v-if="qaExpanded" class="qa-detail-list">
              <view v-for="(qa, index) in qaList" :key="qa.id" class="qa-detail-item">
                <view v-if="index > 0" class="qa-item-divider"></view>
                <view class="qa-question-block">
                  <text class="qa-label">面试官问题</text>
                  <text class="qa-content">{{ qa.question || '未填写' }}</text>
                </view>
                <view class="qa-answer-block">
                  <text class="qa-label">我的回答</text>
                  <text class="qa-content">{{ qa.answer || '未填写' }}</text>
                </view>
              </view>
            </view>
          </view>
        </view>
        
        <view class="card-gap"></view>
        
        <!-- 关联简历卡片 -->
        <view class="confirm-card">
          <view class="confirm-card-header">
            <view class="confirm-card-title">
              <text class="card-title-icon ri ri-file-user-line"></text>
              <text class="card-title-text">关联简历</text>
            </view>
            <text class="card-edit-btn" @click="goToEditStep(2)">编辑</text>
          </view>
          <view class="confirm-card-body">
            <view v-if="selectedResume" class="resume-brief">
              <text class="resume-brief-name">{{ selectedResume.name }}</text>
              <text class="resume-brief-detail">{{ selectedResume.position }} · {{ selectedResume.experience }}</text>
            </view>
            <view v-else class="resume-empty-tip">暂未关联简历</view>
          </view>
        </view>
      </view>
    </scroll-view>
    
    <view class="form-actions">
      <view v-if="currentStep > 0" class="form-btn form-btn-prev" @click="handlePrev">上一步</view>
      <view 
        class="form-btn" 
        :class="isStepValid ? 'form-btn-primary' : 'form-btn-disabled'"
        @click="handleNext"
      >
        {{ currentStep === 3 ? '提交' : '下一步' }}
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import NavBar from '@/components/NavBar.vue'
import StepBar from '@/components/StepBar.vue'
import { interviewApi } from '@/api/interview'

const isEdit = ref(false)
const editId = ref('')
const currentStep = ref(0)
const companyFocus = ref(false)
const positionFocus = ref(false)
const jdFocus = ref(false)

interface SelectedResume {
  id: string
  name: string
  position: string
  experience: string
}

const selectedResume = ref<SelectedResume | null>(null)
const qaExpanded = ref(false)

let qaIdCounter = 1

interface QAItem {
  id: number
  question: string
  answer: string
  questionFocus: boolean
  answerFocus: boolean
}

const qaList = reactive<QAItem[]>([
  { id: qaIdCounter++, question: '', answer: '', questionFocus: false, answerFocus: false }
])

const roundOptions = [
  { label: '初面', value: 'first' },
  { label: '复试', value: 'second' },
  { label: '终面', value: 'final' }
]

const form = reactive({
  companyName: '',
  position: '',
  round: 'first' as 'first' | 'second' | 'final',
  interviewDate: '',
  interviewer: '',
  type: 'online' as 'online' | 'offline' | 'phone',
  startTime: '',
  endTime: '',
  location: '',
  contactPhone: '',
  contactEmail: '',
  remark: '',
  jobDescription: ''
})

const roundLabel = computed(() => {
  const map: Record<string, string> = { first: '初面', second: '复试', final: '终面' }
  return map[form.round] || '初面'
})

const isStepValid = computed(() => {
  if (currentStep.value === 0) {
    return form.companyName.trim() !== '' && form.position.trim() !== '' && form.interviewDate !== ''
  }
  if (currentStep.value === 1) {
    return qaList.every(qa => qa.question.trim() !== '' && qa.answer.trim() !== '')
  }
  if (currentStep.value === 2) {
    // 岗位JD必填，简历可选
    return form.jobDescription.trim() !== ''
  }
  return true
})

onMounted(async () => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1] as any
  const id = currentPage?.options?.id
  
  if (id) {
    isEdit.value = true
    editId.value = id
    const res = await interviewApi.getDetail(id)
    const data = res.data
    form.companyName = data.companyName
    form.position = data.position
    form.round = data.round || 'first'
    form.interviewer = data.interviewer
    form.type = data.type
    form.interviewDate = data.startTime?.substring(0, 10) || ''
    form.startTime = data.startTime?.substring(11, 16) || ''
    form.endTime = data.endTime?.substring(11, 16) || ''
    form.location = data.location
    form.contactPhone = data.contactPhone
    form.contactEmail = data.contactEmail
    form.remark = data.remark
    
    if (data.questions && data.questions.length > 0) {
      qaList.splice(0, qaList.length)
      data.questions.forEach((item: any) => {
        qaList.push({
          id: qaIdCounter++,
          question: item.question || '',
          answer: item.answer || '',
          questionFocus: false,
          answerFocus: false
        })
      })
    }
  }
})

const handleDateChange = (e: any) => {
  form.interviewDate = e.detail.value
}

const handleAddQA = () => {
  qaList.push({
    id: qaIdCounter++,
    question: '',
    answer: '',
    questionFocus: false,
    answerFocus: false
  })
}

const handleDeleteQA = (id: number) => {
  if (qaList.length <= 1) return
  
  uni.showModal({
    title: '确认删除',
    content: '确定删除该组问答？',
    success: (res) => {
      if (res.confirm) {
        const index = qaList.findIndex(qa => qa.id === id)
        if (index > -1) {
          qaList.splice(index, 1)
        }
      }
    }
  })
}

const handleNext = () => {
  if (!isStepValid.value) {
    if (currentStep.value === 0) {
      if (!form.companyName.trim()) {
        uni.showToast({ title: '请输入公司名称', icon: 'none' })
        return
      }
      if (!form.position.trim()) {
        uni.showToast({ title: '请输入岗位名称', icon: 'none' })
        return
      }
      if (!form.interviewDate) {
        uni.showToast({ title: '请选择面试日期', icon: 'none' })
        return
      }
    }
    if (currentStep.value === 1) {
      const firstEmpty = qaList.find(qa => !qa.question.trim())
      if (firstEmpty) {
        uni.showToast({ title: '请填写面试官问题', icon: 'none' })
        return
      }
      const firstEmptyAnswer = qaList.find(qa => !qa.answer.trim())
      if (firstEmptyAnswer) {
        uni.showToast({ title: '请填写我的回答', icon: 'none' })
        return
      }
    }
    if (currentStep.value === 2) {
      if (!form.jobDescription.trim()) {
        uni.showToast({ title: '请输入岗位JD', icon: 'none' })
        return
      }
    }
    return
  }
  
  if (currentStep.value < 3) {
    currentStep.value++
  } else {
    handleSubmit()
  }
}

const handlePrev = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const goToEditStep = (step: number) => {
  currentStep.value = step
}

const goToSelectResume = () => {
  uni.navigateTo({
    url: '/pages/interview/select-resume'
  })
}

// 监听从简历选择页返回
onShow(() => {
  const tempResume = uni.getStorageSync('tempSelectedResume')
  if (tempResume) {
    try {
      selectedResume.value = JSON.parse(tempResume)
    } catch (e) {
      console.error('解析简历数据失败', e)
    }
    uni.removeStorageSync('tempSelectedResume')
  }
})

const handleSubmit = async () => {
  const startTime = form.interviewDate ? `${form.interviewDate} ${form.startTime || '09:00'}` : ''
  const endTime = form.interviewDate ? `${form.interviewDate} ${form.endTime || '10:00'}` : ''
  
  const submitData = {
    ...form,
    startTime,
    endTime,
    questions: qaList.map(qa => ({
      question: qa.question,
      answer: qa.answer
    }))
  }
  
  if (isEdit.value) {
    await interviewApi.update(editId.value, submitData)
    uni.showToast({ title: '更新成功', icon: 'success' })
  } else {
    await interviewApi.create(submitData)
    uni.showToast({ title: '创建成功', icon: 'success' })
  }
  
  setTimeout(() => {
    uni.navigateBack()
  }, 1500)
}
</script>

<style lang="scss" scoped>
.interview-edit-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.edit-content {
  height: 100vh;
  box-sizing: border-box;
  padding-top: calc(var(--status-bar-height, 20px) + 88rpx + 160rpx);
  padding-bottom: calc(140rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(140rpx + env(safe-area-inset-bottom));
}

.form-area {
  padding: 32rpx;
}

.form-card {
  width: 100%;
  background: #ffffff;
  border-radius: 24rpx;
  padding: 32rpx;
  box-sizing: border-box;
  
  &.form-card-disabled {
    opacity: 1;
  }
}

.card-gap {
  height: 32rpx;
}

.spacer-8 {
  height: 16rpx;
}

.form-label-row {
  display: flex;
  align-items: center;
}

.required-mark {
  font-size: 28rpx;
  color: #FF4D4F;
  margin-right: 4rpx;
}

.form-label {
  font-size: 28rpx;
  color: #333333;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
}

.coming-soon-tag {
  margin-left: 16rpx;
  background: #F5F5F5;
  color: #999999;
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 4rpx;
}

.input-wrapper {
  width: 100%;
  height: 88rpx;
  background: #ffffff;
  border: 1rpx solid #DDDDDD;
  border-radius: 16rpx;
  padding: 0 24rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  transition: border-color 0.2s;
  
  &.input-focus {
    border-color: #1677FF;
  }
}

.form-input {
  flex: 1;
  height: 100%;
  font-size: 28rpx;
  color: #333333;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.input-placeholder {
  color: #BBBBBB;
  font-size: 28rpx;
}

.char-count {
  font-size: 24rpx;
  color: #BBBBBB;
  margin-left: 16rpx;
}

.radio-group {
  display: flex;
  gap: 20rpx;
}

.radio-item {
  flex: 1;
  height: 80rpx;
  border: 1rpx solid #DDDDDD;
  background: #ffffff;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  
  &.radio-active {
    background: #1677FF;
    border-color: #1677FF;
  }
}

.radio-text {
  font-size: 28rpx;
  color: #333333;
  font-family: 'SourceHanSans-Regular', sans-serif;
  
  &.radio-text-active {
    color: #ffffff;
    font-weight: 500;
    font-family: 'SourceHanSans-Medium', sans-serif;
  }
}

.date-picker {
  width: 100%;
  height: 88rpx;
  background: #ffffff;
  border: 1rpx solid #DDDDDD;
  border-radius: 16rpx;
  padding: 0 24rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 28rpx;
  color: #333333;
  transition: border-color 0.2s;
  
  &.has-value {
    color: #333333;
  }
}

.date-placeholder {
  color: #BBBBBB;
}

.date-icon {
  font-size: 36rpx;
  color: #BBBBBB;
}

.textarea-disabled {
  width: 100%;
  height: 176rpx;
  background: #F5F5F5;
  border-radius: 16rpx;
  padding: 24rpx;
  box-sizing: border-box;
}

.textarea-placeholder {
  font-size: 28rpx;
  color: #BBBBBB;
}

.placeholder-step {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 400rpx;
}

.placeholder-text {
  font-size: 28rpx;
  color: #999999;
}

.qa-group {
  margin-bottom: 32rpx;
}

.qa-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8rpx;
}

.qa-title {
  font-size: 28rpx;
  color: #333333;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
}

.qa-delete-btn {
  display: flex;
  align-items: center;
  gap: 6rpx;
}

.qa-delete-icon {
  font-size: 32rpx;
  color: #FF4D4F;
}

.qa-delete-text {
  font-size: 26rpx;
  color: #FF4D4F;
}

.textarea-wrapper {
  width: 100%;
  background: #ffffff;
  border: 1rpx solid #DDDDDD;
  border-radius: 16rpx;
  padding: 24rpx;
  box-sizing: border-box;
  transition: border-color 0.2s;
  
  &.textarea-focus {
    border-color: #1677FF;
  }
}

.resume-card {
  width: 100%;
  min-height: 120rpx;
  background: #F8F9FB;
  border-radius: 16rpx;
  padding: 32rpx;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.resume-info {
  flex: 1;
}

.resume-name {
  font-size: 30rpx;
  color: #1A1A1A;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
  margin-bottom: 8rpx;
}

.resume-detail {
  font-size: 24rpx;
  color: #666666;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.resume-empty {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.resume-empty-icon {
  font-size: 40rpx;
  color: #1677FF;
}

.resume-empty-text {
  font-size: 28rpx;
  color: #1677FF;
}

.resume-arrow {
  font-size: 40rpx;
  color: #999999;
}

.form-textarea {
  width: 100%;
  height: 160rpx;
  font-size: 28rpx;
  color: #333333;
  font-family: 'SourceHanSans-Regular', sans-serif;
  line-height: 1.6;
  
  &.form-textarea-tall {
    height: 240rpx;
  }
}

.add-qa-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  padding: 28rpx;
  background: #ffffff;
  border-radius: 24rpx;
  border: 2rpx dashed #DDDDDD;
}

.add-qa-icon {
  font-size: 36rpx;
  color: #1677FF;
}

.add-qa-text {
  font-size: 28rpx;
  color: #1677FF;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
}

.form-actions {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  gap: 24rpx;
  padding: 24rpx 32rpx;
  padding-bottom: calc(24rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  background: #ffffff;
}

.form-btn {
  flex: 1;
  height: 96rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
  
  &.form-btn-prev {
    background: #F5F5F5;
    color: #666666;
  }
  
  &.form-btn-primary {
    background: #1677FF;
    color: #ffffff;
  }
  
  &.form-btn-disabled {
    background: #DDDDDD;
    color: #ffffff;
  }
}

.confirm-card {
  background: #ffffff;
  border-radius: 32rpx;
  padding: 40rpx;
  box-sizing: border-box;
}

.confirm-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32rpx;
}

.confirm-card-title {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.card-title-icon {
  font-size: 36rpx;
  color: #1677FF;
}

.card-title-text {
  font-size: 32rpx;
  font-weight: 600;
  color: #222222;
  font-family: 'SourceHanSans-Bold', sans-serif;
}

.card-edit-btn {
  font-size: 28rpx;
  color: #1677FF;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.confirm-card-body {
  width: 100%;
}

.info-company {
  font-size: 32rpx;
  color: #222222;
  font-family: 'SourceHanSans-Regular', sans-serif;
  margin-bottom: 12rpx;
}

.info-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.info-position {
  font-size: 28rpx;
  color: #666666;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.info-date {
  font-size: 24rpx;
  color: #888888;
  font-family: 'SourceHanSans-Light', sans-serif;
}

.qa-source {
  font-size: 24rpx;
  color: #888888;
  font-family: 'SourceHanSans-Light', sans-serif;
  margin-bottom: 24rpx;
}

.qa-divider {
  width: 100%;
  height: 1rpx;
  background: #E5E7EB;
  margin-bottom: 24rpx;
}

.qa-toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.qa-count {
  font-size: 28rpx;
  color: #222222;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.qa-toggle-btn {
  display: flex;
  align-items: center;
  gap: 4rpx;
}

.toggle-text {
  font-size: 28rpx;
  color: #1677FF;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.toggle-arrow {
  font-size: 32rpx;
  color: #1677FF;
  transition: transform 0.3s;
  
  &.rotated {
    transform: rotate(180deg);
  }
}

.qa-detail-list {
  margin-top: 32rpx;
}

.qa-detail-item {
  width: 100%;
}

.qa-item-divider {
  width: 100%;
  height: 1rpx;
  background: #E5E7EB;
  margin-bottom: 32rpx;
}

.qa-question-block {
  margin-bottom: 28rpx;
}

.qa-answer-block {
  margin-bottom: 0;
}

.qa-label {
  font-size: 28rpx;
  color: #222222;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
  display: block;
  margin-bottom: 12rpx;
}

.qa-content {
  font-size: 28rpx;
  color: #888888;
  font-family: 'SourceHanSans-Regular', sans-serif;
  line-height: 1.6;
  display: block;
}

.resume-brief {
  width: 100%;
}

.resume-brief-name {
  font-size: 30rpx;
  color: #222222;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
  display: block;
  margin-bottom: 8rpx;
}

.resume-brief-detail {
  font-size: 26rpx;
  color: #666666;
  font-family: 'SourceHanSans-Regular', sans-serif;
  display: block;
}

.resume-empty-tip {
  font-size: 28rpx;
  color: #999999;
  font-family: 'SourceHanSans-Regular', sans-serif;
}
</style>
