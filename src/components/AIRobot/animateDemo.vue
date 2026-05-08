<template>
  <div class="ai-robot-container">
    <!-- 标题 -->
    <div class="title">
      <h2>AI机器人动画播放器</h2>
    </div>

    <!-- 动画显示区域 -->
    <div class="animation-area">
      <div class="robot-container" ref="robotContainer">
        <!-- 机器人图片将在这里显示 -->
        <div v-if="!currentImage" class="placeholder">
          点击下方按钮开始播放动画
        </div>
      </div>
    </div>

    <!-- 控制按钮区域 -->
    <div class="control-panel">
      <h3>预定义动画组合</h3>
      <div class="button-group">
        <el-button
          type="primary"
          @click="playPredefinedAnimation('walkInAndStand')"
          :disabled="isPlaying"
        >
          走进并侧身站立
        </el-button>
        <el-button
          type="primary"
          @click="playPredefinedAnimation('walkInAndExplain')"
          :disabled="isPlaying"
        >
          走进并正面讲解
        </el-button>
        <el-button
          type="primary"
          @click="playPredefinedAnimation('fullPerformance')"
          :disabled="isPlaying"
        >
          完整表演
        </el-button>
        <el-button
          type="primary"
          @click="playPredefinedAnimation('thinkAndExplain')"
          :disabled="isPlaying"
        >
          思考后讲解
        </el-button>
      </div>

      <h3>自定义动画组合</h3>
      <div class="button-group">
        <el-button
          type="success"
          @click="playCustomAnimation"
          :disabled="isPlaying"
        >
          自定义组合
        </el-button>
        <el-button
          type="success"
          @click="playLoopAnimation"
          :disabled="isPlaying"
        >
          循环播放
        </el-button>
        <el-button
          type="success"
          @click="playComplexAnimation"
          :disabled="isPlaying"
        >
          复杂组合
        </el-button>
      </div>

      <h3>单个动画</h3>
      <div class="button-group">
        <el-button
          type="warning"
          @click="playSingleAnimation('1_1左屏左下角_侧身')"
          :disabled="isPlaying"
        >
          侧身站立
        </el-button>
        <el-button
          type="warning"
          @click="playSingleAnimation('1_2数字人正面面对观众')"
          :disabled="isPlaying"
        >
          正面面对
        </el-button>
        <el-button
          type="warning"
          @click="playSingleAnimation('4_1_1左走进')"
          :disabled="isPlaying"
        >
          左走进
        </el-button>
      </div>

      <h3>播放控制</h3>
      <div class="button-group">
        <el-button
          type="info"
          @click="pauseAnimation"
          :disabled="!isPlaying"
        >
          暂停
        </el-button>
        <el-button
          type="info"
          @click="resumeAnimation"
          :disabled="isPlaying"
        >
          恢复
        </el-button>
        <el-button
          type="danger"
          @click="stopAnimation"
          :disabled="!isPlaying"
        >
          停止
        </el-button>
      </div>
    </div>

    <!-- 状态显示 -->
    <div class="status-panel">
      <h3>播放状态</h3>
      <div class="status-info">
        <p><strong>播放状态:</strong> {{ isPlaying ? '播放中' : '已停止' }}</p>
        <p><strong>当前步骤:</strong> {{ currentStepIndex + 1 }}</p>
        <p><strong>当前动画:</strong> {{ currentAnimationName || '无' }}</p>
      </div>
    </div>

    <!-- 日志显示 -->
    <div class="log-panel">
      <h3>播放日志</h3>
      <div class="log-content">
        <div v-for="(log, index) in logs" :key="index" class="log-item">
          {{ log }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

import type { AnimationSequence } from './helper/animationPlayer'
import { animationPlayer, predefinedAnimations } from './helper/animationPlayer'
import { robotImgs } from './helper/robotImgs'

// 响应式数据
const robotContainer = ref<HTMLElement>()
const isPlaying = ref(false)
const currentStepIndex = ref(0)
const currentAnimationName = ref('')
const currentImage = ref<string>('')
const logs = ref<string[]>([])

// 添加日志
const addLog = (message: string) => {
  const timestamp = new Date().toLocaleTimeString()
  logs.value.unshift(`[${timestamp}] ${message}`)
  // 限制日志数量
  if (logs.value.length > 20) {
    logs.value = logs.value.slice(0, 20)
  }
}

// 播放预定义动画
const playPredefinedAnimation = (key: keyof typeof predefinedAnimations) => {
  if (!robotContainer.value) return

  const sequence = { ...predefinedAnimations[key] } // 创建副本，避免修改原对象

  addLog(`开始播放: ${sequence.name}`)

  // 设置回调函数
  sequence.onStepChange = (step, index) => {
    currentStepIndex.value = index
    currentAnimationName.value = step.imageKey
    addLog(`执行第${index + 1}步: ${step.imageKey}`)
  }

  sequence.onComplete = () => {
    isPlaying.value = false
    currentStepIndex.value = 0
    currentAnimationName.value = ''
    addLog(`${sequence.name} 播放完成`)
  }

  isPlaying.value = true
  animationPlayer.playSequence(sequence, robotContainer.value)
}

// 播放自定义动画组合
const playCustomAnimation = () => {
  if (!robotContainer.value) return

  const customSequence: AnimationSequence = {
    id: 'customSequence',
    name: '自定义动画组合',
    steps: [
      { imageKey: '4_1_1左走进', delay: 0, duration: 2000 },
      { imageKey: '1_1左屏左下角_侧身', delay: 0, duration: 2000 },
      { imageKey: '3_1左屏左下角_侧身_讲解', delay: 0, duration: 3000 },
      { imageKey: '4_1_2右跑出', delay: 0, duration: 0 }
    ],
    onStepChange: (step, index) => {
      currentStepIndex.value = index
      currentAnimationName.value = step.imageKey
      addLog(`执行第${index + 1}步: ${step.imageKey}`)
    },
    onComplete: () => {
      isPlaying.value = false
      currentStepIndex.value = 0
      currentAnimationName.value = ''
      addLog('自定义动画组合播放完成')
    }
  }

  addLog('开始播放: 自定义动画组合')
  isPlaying.value = true
  animationPlayer.playSequence(customSequence, robotContainer.value)
}

// 播放循环动画
const playLoopAnimation = () => {
  if (!robotContainer.value) return

  const loopSequence: AnimationSequence = {
    id: 'loopSequence',
    name: '循环播放动画',
    loop: true,
    steps: [
      { imageKey: '5_2_1正面_思考', delay: 0, duration: 2000 },
      { imageKey: '3_2中屏右下角_正面_有手势', delay: 0, duration: 3000 }
    ],
    onStepChange: (step, index) => {
      currentStepIndex.value = index
      currentAnimationName.value = step.imageKey
      addLog(`执行第${index + 1}步: ${step.imageKey}`)
    },
    onComplete: () => {
      addLog('循环动画完成一轮')
    }
  }

  addLog('开始播放: 循环播放动画')
  isPlaying.value = true
  animationPlayer.playSequence(loopSequence, robotContainer.value)
}

// 播放复杂动画组合
const playComplexAnimation = () => {
  if (!robotContainer.value) return

  const complexSequence: AnimationSequence = {
    id: 'complexSequence',
    name: '复杂动画组合',
    steps: [
      { imageKey: '4_1_1左走进', delay: 0, duration: 2000 },
      { imageKey: '1_1左屏左下角_侧身', delay: 0, duration: 2000 },
      { imageKey: '1_2数字人正面面对观众', delay: 0, duration: 2000 },
      { imageKey: '3_2中屏右下角_正面_有手势', delay: 0, duration: 4000 },
      { imageKey: '5_1_1中间敬礼', delay: 0, duration: 2000 },
      { imageKey: '4_1_2右跑出', delay: 0, duration: 0 }
    ],
    onStepChange: (step, index) => {
      currentStepIndex.value = index
      currentAnimationName.value = step.imageKey
      addLog(`执行第${index + 1}步: ${step.imageKey}`)
    },
    onComplete: () => {
      isPlaying.value = false
      currentStepIndex.value = 0
      currentAnimationName.value = ''
      addLog('复杂动画组合播放完成')
    }
  }

  addLog('开始播放: 复杂动画组合')
  isPlaying.value = true
  animationPlayer.playSequence(complexSequence, robotContainer.value)
}

// 播放单个动画
const playSingleAnimation = (imageKey: string) => {
  if (!robotContainer.value) return

  addLog(`播放单个动画: ${imageKey}`)
  isPlaying.value = true
  currentAnimationName.value = imageKey

  // 3秒后自动停止
  setTimeout(() => {
    isPlaying.value = false
    currentAnimationName.value = ''
    addLog(`单个动画播放完成: ${imageKey}`)
  }, 3000)

  animationPlayer.playSingle(imageKey as any, robotContainer.value, 3000)
}

// 暂停动画
const pauseAnimation = () => {
  animationPlayer.pause()
  isPlaying.value = false
  addLog('动画已暂停')
}

// 恢复动画
const resumeAnimation = () => {
  animationPlayer.resume()
  isPlaying.value = true
  addLog('动画已恢复')
}

// 停止动画
const stopAnimation = () => {
  animationPlayer.stop()
  isPlaying.value = false
  currentStepIndex.value = 0
  currentAnimationName.value = ''
  addLog('动画已停止')
}

// 监听播放状态变化
const updateStatus = () => {
  const status = animationPlayer.getStatus()
  isPlaying.value = status.isPlaying
  currentStepIndex.value = status.currentStepIndex
  currentAnimationName.value = status.currentSequence?.name || ''
}

// 定时更新状态
let statusTimer: NodeJS.Timeout

onMounted(() => {
  addLog('AI机器人动画播放器已启动')
  // 每秒更新一次状态
  statusTimer = setInterval(updateStatus, 1000)
})

onUnmounted(() => {
  if (statusTimer) {
    clearInterval(statusTimer)
  }
  animationPlayer.stop()
})
</script>

<style scoped>
.ai-robot-container {
  max-width: 1200px;
  padding: 20px;
  margin: 0 auto;
  font-family: 'Microsoft YaHei', sans-serif;
}
.title {
  margin-bottom: 30px;
  text-align: center;
}
.title h2 {
  margin: 0;
  color: #409eff;
}
.animation-area {
  margin-bottom: 30px;
}
.robot-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 400px;
  height: 400px;
  margin: 0 auto;
  overflow: hidden;
  background-color: #f5f7fa;
  border: 2px solid #dcdfe6;
  border-radius: 8px;
}
.placeholder {
  font-size: 16px;
  color: #909399;
  text-align: center;
}
.control-panel {
  margin-bottom: 30px;
}
.control-panel h3 {
  padding-left: 10px;
  margin: 20px 0 15px;
  font-size: 16px;
  color: #606266;
  border-left: 4px solid #409eff;
}
.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}
.button-group .el-button {
  margin: 0;
}
.status-panel, .log-panel {
  margin-bottom: 30px;
}
.status-panel h3, .log-panel h3 {
  padding-left: 10px;
  margin: 20px 0 15px;
  font-size: 16px;
  color: #606266;
  border-left: 4px solid #67c23a;
}
.status-info p {
  margin: 8px 0;
  color: #606266;
}
.log-content {
  max-height: 200px;
  padding: 10px;
  overflow-y: auto;
  background-color: #f5f7fa;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
}
.log-item {
  padding: 5px 0;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  color: #606266;
  border-bottom: 1px solid #ebeef5;
}
.log-item:last-child {
  border-bottom: none;
}

/* 响应式设计 */
@media (width <= 768px) {
  .robot-container {
    width: 300px;
    height: 300px;
  }
  .button-group {
    flex-direction: column;
  }
  .button-group .el-button {
    width: 100%;
  }
}
</style>
