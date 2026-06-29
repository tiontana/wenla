<template>
  <view class="report-page">
    <view class="navbar">
      <view class="nav-back" @click="handleBack">
        <text class="nav-icon"></text>
      </view>
      <text class="nav-title">复盘报告</text>
      <view class="nav-action" @click="handleShare">
        <text class="nav-icon"></text>
      </view>
    </view>
    
    <view class="page-header">
      <view class="company-info">
        <text class="company-name">{{ reportInfo.companyName }}</text>
        <text class="divider">·</text>
        <text class="position">{{ reportInfo.position }}</text>
      </view>
      <view class="tags-row">
        <view class="tag tag-round">{{ reportInfo.round }}</view>
        <text class="date">{{ reportInfo.date }}</text>
        <view class="tag tag-result">{{ reportInfo.result }}</view>
      </view>
    </view>
    
    <view class="tab-bar">
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'overview' }"
        @click="currentTab = 'overview'"
      >
        <text class="tab-text">总览</text>
        <view class="tab-indicator" v-if="currentTab === 'overview'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'improve' }"
        @click="currentTab = 'improve'"
      >
        <text class="tab-text">待改进</text>
        <view class="tab-indicator" v-if="currentTab === 'improve'"></view>
      </view>
      <view 
        class="tab-item" 
        :class="{ active: currentTab === 'questions' }"
        @click="currentTab = 'questions'"
      >
        <text class="tab-text">全部问答</text>
        <view class="tab-indicator" v-if="currentTab === 'questions'"></view>
      </view>
    </view>
    
    <scroll-view class="tab-content" scroll-y>
      <view v-if="currentTab === 'overview'" class="overview-content">
        <view class="card">
          <text class="card-title">综合评价</text>
          <text class="card-text">{{ overviewData.summary }}</text>
        </view>
        
        <view class="card">
          <view class="stats-row">
            <view class="stat-item">
              <text class="stat-num stat-blue">{{ overviewData.questionCount }}</text>
              <text class="stat-label">提问</text>
            </view>
            <view class="stat-divider"></view>
            <view class="stat-item">
              <text class="stat-num stat-green">{{ overviewData.goodCount }}</text>
              <text class="stat-label">较好</text>
            </view>
            <view class="stat-divider"></view>
            <view class="stat-item">
              <text class="stat-num stat-red">{{ overviewData.improveCount }}</text>
              <text class="stat-label">待改进</text>
            </view>
          </view>
          <view class="tags-section">
            <text class="tags-label">标签：</text>
            <view class="tag tag-gray" v-for="tag in overviewData.tags" :key="tag">{{ tag }}</view>
          </view>
        </view>
        
        <view class="card" v-if="overviewData.highlights.length > 0">
          <view class="card-header">
            <text class="highlight-icon"></text>
            <text class="card-title">本场亮点</text>
          </view>
          <view class="highlight-list">
            <view class="highlight-item" v-for="(item, index) in overviewData.highlights" :key="index">
              <view class="dot dot-green"></view>
              <text class="highlight-text">{{ item }}</text>
            </view>
          </view>
        </view>
        
        <view class="card" v-if="overviewData.improvements.length > 0">
          <view class="card-header">
            <text class="improve-icon">!</text>
            <text class="card-title">主要问题</text>
          </view>
          <view class="improve-list">
            <view class="improve-item" v-for="(item, index) in overviewData.improvements" :key="index">
              <view class="dot dot-red"></view>
              <text class="improve-text">{{ item }}</text>
            </view>
          </view>
        </view>
      </view>
      
      <view v-else-if="currentTab === 'improve'" class="improve-content">
        <view 
          class="improve-card" 
          v-for="(item, index) in improveData" 
          :key="index"
        >
          <view class="card-header-row">
            <view class="card-header-left">
              <view class="card-num">{{ index + 1 }}</view>
              <text class="question-title">{{ item.question }}</text>
            </view>
            <text 
              class="expand-icon" 
              :class="{ expanded: item.expanded }"
              @click="toggleExpand(item)"
            ></text>
          </view>
          
          <view class="card-body" v-if="item.expanded">
            <view class="card-divider"></view>
            
            <view class="field">
              <text class="field-label">提问考点</text>
              <text class="field-text">{{ item.examPoint }}</text>
            </view>
            
            <view class="field">
              <text class="field-label">应答策略</text>
              <text class="field-text">{{ item.strategy }}</text>
            </view>
            
            <view class="field">
              <view class="field-header">
                <text class="field-label">推荐回答</text>
                <view class="copy-btn" @click="copyText(item.recommended)">
                  <text class="copy-icon"></text>
                  <text class="copy-text">复制</text>
                </view>
              </view>
              <view class="recommended-box">
                <text class="recommended-text">{{ item.recommended }}</text>
              </view>
            </view>
            
            <view class="field">
              <text class="field-label">改进意见</text>
              <text class="field-text">{{ item.suggestion }}</text>
            </view>
          </view>
        </view>
      </view>
      
      <view v-else-if="currentTab === 'questions'" class="questions-content">
        <view 
          class="question-card" 
          v-for="(item, index) in questionsData" 
          :key="index"
        >
          <view class="card-header-row">
            <text class="question-num">Q{{ index + 1 }}: {{ item.question }}</text>
            <text 
              class="expand-icon" 
              :class="{ expanded: item.expanded }"
              @click="toggleQuestionExpand(item)"
            >{{ item.expanded ? '' : '' }}</text>
          </view>
          
          <view class="question-summary">
            <text class="summary-text">{{ item.summary }}</text>
            <view class="tag" :class="getRatingClass(item.rating)">{{ item.rating }}</view>
          </view>
          
          <view class="card-body" v-if="item.expanded">
            <view class="card-divider"></view>
            
            <view class="field">
              <text class="field-label">提问考点</text>
              <text class="field-text">{{ item.examPoint }}</text>
            </view>
            
            <view class="field">
              <text class="field-label">作答亮点总结</text>
              <text class="field-text">{{ item.highlights }}</text>
            </view>
            
            <view class="field">
              <view class="field-header">
                <text class="field-label">我的回答</text>
                <view class="tag" :class="getRatingClass(item.rating)">{{ item.rating }}</view>
              </view>
              <view class="answer-box">
                <text class="answer-text">{{ item.answer }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { interviewApi } from '@/api/interview'

const currentTab = ref('overview')

const reportInfo = reactive({
  companyName: '',
  position: '',
  round: '',
  date: '',
  result: ''
})

const overviewData = reactive({
  summary: '',
  questionCount: 0,
  goodCount: 0,
  improveCount: 0,
  tags: [] as string[],
  highlights: [] as string[],
  improvements: [] as string[]
})

interface ImproveItem {
  question: string
  expanded: boolean
  examPoint: string
  strategy: string
  recommended: string
  suggestion: string
}

const improveData = ref<ImproveItem[]>([])

interface QuestionItem {
  question: string
  expanded: boolean
  summary: string
  rating: string
  examPoint: string
  highlights: string
  answer: string
}

const questionsData = ref<QuestionItem[]>([])

const toggleExpand = (item: ImproveItem) => {
  item.expanded = !item.expanded
}

const toggleQuestionExpand = (item: QuestionItem) => {
  item.expanded = !item.expanded
}

const getRatingClass = (rating: string) => {
  if (rating === '较好') return 'tag-good'
  if (rating === '待改进') return 'tag-improve'
  return 'tag-general'
}

const copyText = (text: string) => {
  uni.setClipboardData({
    data: text,
    success: () => {
      uni.showToast({ title: '已复制', icon: 'success' })
    }
  })
}

const handleShare = () => {
  uni.showToast({ title: '分享功能开发中', icon: 'none' })
}

const handleBack = () => {
  uni.navigateBack()
}

const generateMockData = () => {
  overviewData.summary = '你在本次面试中展现了扎实的前端基础功底，对项目经验的描述较为清晰。在回答技术深度问题时表现良好，但在行为面试环节的回答结构可以进一步优化。整体沟通表达流畅，展现了良好的职业素养。'
  overviewData.questionCount = 8
  overviewData.goodCount = 5
  overviewData.improveCount = 3
  overviewData.tags = ['项目深挖', '基础知识']
  overviewData.highlights = [
    '对Vue响应式原理理解深入，能结合源码说明',
    '项目经验丰富，技术方案描述清晰',
    '沟通表达流畅，逻辑思维清晰'
  ]
  overviewData.improvements = [
    '行为面试回答结构需要优化，建议使用STAR法则',
    '部分基础知识不够扎实，需要加强',
    '回答缺乏具体数据支撑'
  ]
  
  improveData.value = [
    {
      question: 'Q: 请介绍一个最有挑战的项目',
      expanded: true,
      examPoint: '项目经验深度、技术方案选型能力、量化成果表达',
      strategy: '使用 STAR 法则：先简述项目背景（Situation），明确你的角色和任务（Task），详述采取的行动（Action），最后用数据量化结果（Result）。',
      recommended: '在上一家公司，我主导了电商平台首页的重构项目。当时面临的核心挑战是页面加载速度过慢导致用户流失率高达 15%。我作为前端负责人，首先通过 Lighthouse 分析定位了性能瓶颈，然后制定了分阶段优化方案：第一阶段实施代码分割和 Tree Shaking，第二阶段引入图片懒加载和 WebP 格式，第三阶段部署 CDN 和资源预加载。最终将 FCP 从 3 秒降至 800 毫秒，用户跳出率下降了 12%，转化率提升了 8%。',
      suggestion: '回答缺乏具体数据支撑，建议使用STAR法则进行结构化表达，补充量化成果；同时增加技术方案选型细节，体现架构思考能力。'
    },
    {
      question: 'Q: 说说你最大的缺点',
      expanded: false,
      examPoint: '自我认知能力、成长意识、改进行动',
      strategy: '选择一个与岗位要求不直接冲突的缺点，重点描述已经采取的改进措施和取得的成效，展示成长潜力。',
      recommended: '我之前在处理紧急任务时容易陷入细节，导致整体进度受到影响。意识到这个问题后，我开始使用优先级矩阵来规划任务，先完成核心需求再处理优化项。通过这种方式，我在最近一个项目中将紧急任务的完成效率提升了30%。',
      suggestion: '避免选择致命缺点，重点展示改进行动和成果，体现成长潜力。'
    },
    {
      question: 'Q: 你为什么想来我们公司',
      expanded: false,
      examPoint: '对公司的了解程度、职业规划匹配度、动机真实性',
      strategy: '提前调研公司业务和技术栈，结合个人职业规划说明匹配度，避免泛泛而谈。',
      recommended: '我一直关注贵公司在短视频领域的技术创新，特别是在实时互动和内容推荐方面的突破。我之前在直播平台的项目经验让我积累了丰富的实时通信和性能优化经验，希望能加入团队贡献自己的力量。',
      suggestion: '需要更具体地说明对公司业务和技术的了解，体现真实的兴趣和动机。'
    }
  ]
  
  questionsData.value = [
    {
      question: '请做一个简单的自我介绍',
      expanded: false,
      summary: '回答结构清晰，时间控制在 2 分钟内，涵盖了基本背景、核心技能和项目经验',
      rating: '较好',
      examPoint: '表达能力、自我定位、核心竞争力展示',
      highlights: '结构清晰，重点突出，能在短时间内展示核心优势',
      answer: '您好，我叫张三，毕业于XX大学计算机专业，有3年前端开发经验。主要技术栈是Vue、React和TypeScript。在上一家公司，我负责了多个核心项目的前端架构设计和开发工作，其中电商平台重构项目将页面性能提升了50%。我对技术有强烈的热情，喜欢研究新技术并应用到实际项目中。'
    },
    {
      question: '说说你对 Vue 响应式原理的理解',
      expanded: true,
      summary: '对Proxy和依赖收集理解深入，能结合源码说明；完整覆盖了Vue 2到Vue 3的响应式演进',
      rating: '较好',
      examPoint: 'Vue 响应式原理、Proxy 与 Object.defineProperty 对比、依赖收集与派发更新机制',
      highlights: '对 Proxy 和依赖收集理解深入，能结合源码说明；完整覆盖了 Vue 2 到 Vue 3 的响应式演进，表达清晰有逻辑。',
      answer: 'Vue 2 使用 Object.defineProperty 实现响应式，无法检测数组索引和对象新属性的变化，需要通过 Vue.set 补充。Vue 3 升级为 Proxy，可以拦截更多操作类型，包括属性添加、删除、数组索引等，同时性能更优。依赖收集通过 Dep 和 Watcher 实现，每个响应式数据有一个 Dep，当数据被读取时收集依赖，数据变化时通知 Watcher 更新视图。'
    },
    {
      question: '请介绍一个最有挑战的项目',
      expanded: false,
      summary: '项目描述较完整，但缺乏具体数据支撑和技术方案选型细节',
      rating: '待改进',
      examPoint: '项目经验深度、技术方案选型能力、量化成果表达',
      highlights: '能描述项目背景和主要工作内容',
      answer: '我之前做过一个电商平台的重构项目，主要是优化页面加载性能。我们做了代码分割、图片优化等工作，最终性能有了明显提升。'
    },
    {
      question: '说说你最大的缺点',
      expanded: false,
      summary: '回答过于笼统，缺乏具体改进措施和成果',
      rating: '待改进',
      examPoint: '自我认知能力、成长意识、改进行动',
      highlights: '能正视自身不足',
      answer: '我觉得自己有时候会追求完美，导致进度较慢。'
    },
    {
      question: '你为什么想来我们公司',
      expanded: false,
      summary: '回答比较泛泛，缺乏对公司的具体了解',
      rating: '待改进',
      examPoint: '对公司的了解程度、职业规划匹配度、动机真实性',
      highlights: '表达了加入的意愿',
      answer: '因为贵公司是行业内的知名企业，发展前景好，我想在这里学习和成长。'
    },
    {
      question: '什么是闭包？举个例子',
      expanded: false,
      summary: '定义清晰，例子恰当，能说明闭包的实际应用场景',
      rating: '较好',
      examPoint: 'JavaScript基础、作用域、闭包概念及应用',
      highlights: '定义准确，例子能说明闭包的核心特点',
      answer: '闭包是指有权访问另一个函数作用域中变量的函数。比如在函数内部定义一个内部函数，内部函数可以访问外部函数的变量。常见应用场景包括数据私有化、函数柯里化等。例如：function outer() { let count = 0; return function() { return ++count; } } const counter = outer(); counter() 返回1，counter() 返回2。'
    },
    {
      question: 'HTTP和HTTPS的区别',
      expanded: false,
      summary: '能清晰说明加密、端口、安全性等核心区别',
      rating: '较好',
      examPoint: '网络基础知识、安全协议、HTTPS原理',
      highlights: '关键点覆盖全面',
      answer: 'HTTP是明文传输，HTTPS是加密传输。HTTPS需要CA证书，默认端口443，HTTP默认端口80。HTTPS通过SSL/TLS加密数据，安全性更高，能防止数据被窃取和篡改。'
    },
    {
      question: 'Promise的三种状态是什么',
      expanded: false,
      summary: '回答准确，能说明状态转换规则',
      rating: '较好',
      examPoint: '异步编程、Promise概念、状态管理',
      highlights: '概念清晰',
      answer: 'Promise有三种状态：pending（进行中）、fulfilled（已成功）、rejected（已失败）。状态一旦改变就不可逆转，从pending可以变为fulfilled或rejected。'
    }
  ]
}

onMounted(async () => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const options = (currentPage as any).$page?.options || {}
  const id = options.id || ''
  
  if (id) {
    const res = await interviewApi.getDetail(id)
    reportInfo.companyName = res.data.companyName || '字节跳动'
    reportInfo.position = res.data.position || '前端开发工程师'
    reportInfo.round = res.data.round === 'first' ? '初面' : res.data.round === 'second' ? '复面' : '终面'
    reportInfo.date = res.data.startTime ? res.data.startTime.substring(0, 10) : '2026-05-20'
    reportInfo.result = '待通知'
  } else {
    reportInfo.companyName = '字节跳动'
    reportInfo.position = '前端开发工程师'
    reportInfo.round = '初面'
    reportInfo.date = '2026-05-20'
    reportInfo.result = '待通知'
  }
  
  generateMockData()
})
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';

.report-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 88rpx;
  background: #FFFFFF;
  padding: 0 32rpx;
  
  .nav-back,
  .nav-action {
    width: 88rpx;
    height: 88rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .nav-icon {
    font-family: 'remixicon';
    font-size: 48rpx;
    color: #1A1A1A;
  }
  
  .nav-title {
    font-size: 34rpx;
    font-weight: 600;
    color: #1A1A1A;
  }
}

.page-header {
  background: #FFFFFF;
  padding: 32rpx;
  
  .company-info {
    display: flex;
    align-items: center;
    
    .company-name {
      font-size: 36rpx;
      font-weight: 700;
      color: #1A1A1A;
    }
    
    .divider {
      font-size: 28rpx;
      color: #999999;
      margin: 0 16rpx;
    }
    
    .position {
      font-size: 28rpx;
      color: #333333;
    }
  }
  
  .tags-row {
    display: flex;
    align-items: center;
    margin-top: 16rpx;
    
    .tag {
      padding: 2rpx 12rpx;
      border-radius: 8rpx;
      font-size: 22rpx;
      
      &.tag-round {
        background: #E6F2FF;
        color: #1677FF;
        font-weight: 500;
      }
      
      &.tag-result {
        background: #F0F0F0;
        color: #BBBBBB;
        margin-left: auto;
      }
    }
    
    .date {
      font-size: 24rpx;
      color: #999999;
      margin: 0 16rpx;
    }
  }
}

.tab-bar {
  display: flex;
  background: #FFFFFF;
  padding: 16rpx 32rpx 0;
  
  .tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-bottom: 20rpx;
    
    .tab-text {
      font-size: 28rpx;
      color: #999999;
    }
    
    &.active {
      .tab-text {
        color: #1677FF;
        font-weight: 500;
      }
      
      .tab-indicator {
        width: 66rpx;
        height: 6rpx;
        background: #1677FF;
        border-radius: 3rpx;
        margin-top: 12rpx;
      }
    }
  }
}

.tab-content {
  height: calc(100vh - 340rpx);
  padding: 24rpx;
}

.card {
  background: #FFFFFF;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  
  .card-title {
    font-size: 32rpx;
    font-weight: 600;
    color: #1A1A1A;
    display: block;
    margin-bottom: 20rpx;
  }
  
  .card-text {
    font-size: 28rpx;
    color: #333333;
    line-height: 1.6;
  }
  
  .card-header {
    display: flex;
    align-items: center;
    margin-bottom: 20rpx;
    
    .highlight-icon {
      font-family: 'remixicon';
      font-size: 36rpx;
      color: #52C41A;
      margin-right: 12rpx;
    }
    
    .improve-icon {
      width: 40rpx;
      height: 40rpx;
      background: #FF4D4F;
      color: #FFFFFF;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24rpx;
      font-weight: bold;
      margin-right: 12rpx;
    }
  }
}

.stats-row {
  display: flex;
  align-items: center;
  justify-content: space-around;
  
  .stat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    
    .stat-num {
      font-size: 48rpx;
      font-weight: 700;
      
      &.stat-blue {
        color: #1677FF;
      }
      
      &.stat-green {
        color: #52C41A;
      }
      
      &.stat-red {
        color: #FF4D4F;
      }
    }
    
    .stat-label {
      font-size: 24rpx;
      color: #999999;
      margin-top: 8rpx;
    }
  }
  
  .stat-divider {
    width: 2rpx;
    height: 72rpx;
    background: #EEEEEE;
  }
}

.tags-section {
  display: flex;
  align-items: center;
  margin-top: 24rpx;
  padding-top: 24rpx;
  border-top: 1rpx solid #F5F5F5;
  
  .tags-label {
    font-size: 24rpx;
    color: #BBBBBB;
  }
  
  .tag-gray {
    padding: 2rpx 12rpx;
    background: #F0F0F0;
    border-radius: 8rpx;
    font-size: 22rpx;
    color: #BBBBBB;
    margin-left: 12rpx;
  }
}

.highlight-list,
.improve-list {
  display: flex;
  flex-direction: column;
  
  .highlight-item,
  .improve-item {
    display: flex;
    align-items: flex-start;
    padding: 16rpx 0;
    
    .dot {
      width: 12rpx;
      height: 12rpx;
      border-radius: 50%;
      margin-top: 12rpx;
      margin-right: 12rpx;
      flex-shrink: 0;
      
      &.dot-green {
        background: #52C41A;
      }
      
      &.dot-red {
        background: #FF4D4F;
      }
    }
    
    .highlight-text,
    .improve-text {
      font-size: 28rpx;
      color: #333333;
      line-height: 1.6;
    }
  }
}

.improve-card,
.question-card {
  background: #FFFFFF;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 16rpx;
  
  .card-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    
    .card-header-left {
      display: flex;
      align-items: flex-start;
      flex: 1;
    }
    
    .card-num {
      width: 44rpx;
      height: 44rpx;
      background: #FF4D4F;
      color: #FFFFFF;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24rpx;
      font-weight: 700;
      flex-shrink: 0;
      margin-right: 16rpx;
    }
    
    .question-title {
      font-size: 30rpx;
      font-weight: 600;
      color: #1A1A1A;
      flex: 1;
    }
    
    .question-num {
      font-size: 28rpx;
      font-weight: 500;
      color: #333333;
      flex: 1;
    }
    
    .expand-icon {
      font-family: 'remixicon';
      font-size: 40rpx;
      color: #999999;
      transition: transform 0.3s;
      
      &.expanded {
        transform: rotate(180deg);
      }
    }
  }
  
  .question-summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 16rpx;
    
    .summary-text {
      font-size: 26rpx;
      color: #999999;
      flex: 1;
      margin-right: 16rpx;
    }
    
    .tag {
      padding: 2rpx 12rpx;
      border-radius: 8rpx;
      font-size: 22rpx;
      font-weight: 500;
      
      &.tag-good {
        background: #F0FAF0;
        color: #52C41A;
      }
      
      &.tag-improve {
        background: #FFF2F0;
        color: #FF4D4F;
      }
      
      &.tag-general {
        background: #FFFBE6;
        color: #FAAD14;
      }
    }
  }
  
  .card-body {
    margin-top: 24rpx;
    
    .card-divider {
      height: 1rpx;
      background: #F0F0F0;
      margin-bottom: 24rpx;
    }
    
    .field {
      margin-bottom: 24rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .field-label {
        font-size: 26rpx;
        color: #999999;
        display: block;
        margin-bottom: 12rpx;
        font-weight: 500;
      }
      
      .field-text {
        font-size: 28rpx;
        color: #333333;
        line-height: 1.6;
        display: block;
      }
      
      .field-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12rpx;
        
        .field-label {
          margin-bottom: 0;
        }
        
        .copy-btn {
          display: flex;
          align-items: center;
          
          .copy-icon {
            font-family: 'remixicon';
            font-size: 28rpx;
            color: #1677FF;
          }
          
          .copy-text {
            font-size: 24rpx;
            color: #1677FF;
            margin-left: 4rpx;
          }
        }
      }
      
      .recommended-box {
        background: #E6F2FF;
        border-radius: 16rpx;
        padding: 24rpx;
        
        .recommended-text {
          font-size: 28rpx;
          color: #333333;
          line-height: 1.6;
        }
      }
      
      .answer-box {
        background: #FAFAFA;
        border: 2rpx solid #DDDDDD;
        border-radius: 16rpx;
        padding: 24rpx;
        
        .answer-text {
          font-size: 28rpx;
          color: #666666;
          line-height: 1.6;
        }
      }
    }
  }
}
</style>