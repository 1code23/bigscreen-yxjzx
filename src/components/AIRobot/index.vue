<template>
  <div>
    <div class="ai-robot-container" v-drag :style="robotPosition" v-show="showRobot">
      <div class="robot-wrapper">
        <!-- 科技感菜单 -->
        <div class="tech-menu" v-if="showMenu" :class="{ 'menu-visible': showMenu }">
          <div class="menu-item" @click="handleSpeech" v-if="isDiseasePage">
            <div class="menu-icon">{{ hooksIsPlaying && !isPaused ? '⏸️' : '🎤' }}</div>
            <span class="menu-text">{{ hooksIsPlaying && !isPaused ? '暂停' : '演讲' }}</span>
            <div class="menu-glow"></div>
          </div>
          <div class="menu-item" @click="handleStop" v-if="hooksIsPlaying && isDiseasePage">
            <div class="menu-icon">⏹️</div>
            <span class="menu-text">停止</span>
            <div class="menu-glow"></div>
          </div>
          <div class="menu-item" @click="handleAIQA('')">
            <div class="menu-icon">🤖</div>
            <span class="menu-text">AI问答</span>
            <div class="menu-glow"></div>
          </div>
          <div class="menu-item" @click="handleHide">
            <div class="menu-icon">👁️</div>
            <span class="menu-text">隐藏</span>
            <div class="menu-glow"></div>
          </div>
        </div>

        <div class="speech-bubble" v-if="content" :style="speechBubbleStyle">
          <div class="bubble-content" ref="bubbleContent" v-auto-scroll="{ delay: 50, smooth: true, threshold: 20 }">
            <Typewriter :content="content" :typing="{ step: 1, interval: typewriterInterval }" />
          </div>
          <div class="bubble-arrow"></div>
        </div>
        <!-- 隐藏小智机器人 -->
        <div class="robot-img cursor-pointer" ref="robotContainer" @click="handleRobotClick" v-if="false">
          <!-- 机器人图片将在这里显示 -->
        </div>
      </div>
    </div>
    <teleport to="body">
      <div class="hight-border" :style="highlightBorderStyle"></div>
      <el-button type="primary" @click="handleShowRobot" class="open-ai-chat-btn" v-if="!showRobot && !isAiChatOpen">
        呼唤小智
      </el-button>
    </teleport>
  </div>
</template>

<script setup lang="ts">
  import AIChat from '@/components/AIChat/index.vue'
  import Typewriter from '@/components/Typewriter/index.vue'
  import type { AnimationSequence } from './helper/animationPlayer'
  import { animationPlayer } from './helper/animationPlayer'
  import { playAudio } from './helper/robotAudios'
  import { useRobotSteps } from './hooks'
  import { commonApi } from '@/api'
  import { getToken } from '@/utils/auth'
  import { useBus } from '@/utils/bus'
  import lib from '@/utils/lib'
  import CreateMqtt from '@/utils/mqtt.js'
  import { usePopWindowV2 } from 'znyg-frontend-common'

  const { showPopWindowV2 } = usePopWindowV2()
  const { registerMethod, callMethod } = useBus()

  // 仅在病害屏展示演讲/停止
  const isDiseasePage = computed(() => lib?.store()?.screen?.activePage == 'DiseasePage')

  const content = ref<string>('')
  const typewriterInterval = ref<number>(160)
  const showRobot = ref(true)
  const showMenu = ref(false)
  const isAiChatOpen = ref(false)
  const robotContainer = ref<HTMLElement>()
  const highlightBorderStyle = ref({
    top: '320px',
    left: '960px',
    width: '200px',
    height: '200px',
    display: 'none'
  })

  // 字幕气泡样式配置 - 默认为right定位
  const speechBubbleStyle = ref({
    right: '-780px',
    left: 'auto',
    top: '0px',
    maxWidth: '800px'
  })

  // 对齐 101：编辑模式开关
  const isEditMode = ref(false)

  const robotPosition = ref({
    top: '320px',
    left: '850px'
  })

  const { useAnimationController } = useRobotSteps(robotPosition, robotContainer, content, highlightBorderStyle, typewriterInterval, speechBubbleStyle)
  const { nextStep, play, pause, resume, stop, isPlaying: hooksIsPlaying, isPaused } = useAnimationController()

  const vDrag = (el) => {
    let isDragging = false
    let startX, startY
    let mouseMoveHandler = null
    let mouseUpHandler = null
    let keyUpHandler = null

    el.onmousedown = function (e) {
      isDragging = false
      startX = e.clientX
      startY = e.clientY

      let divx = e.clientX - el.offsetLeft
      let divy = e.clientY - el.offsetTop

      if (mouseMoveHandler) {
        document.removeEventListener('mousemove', mouseMoveHandler)
      }
      if (mouseUpHandler) {
        document.removeEventListener('mouseup', mouseUpHandler)
      }
      if (keyUpHandler) {
        document.removeEventListener('keyup', keyUpHandler)
      }

      mouseMoveHandler = function (e) {
        if (!isDragging && (Math.abs(e.clientX - startX) > 5 || Math.abs(e.clientY - startY) > 5)) {
          isDragging = true
        }

        if (isDragging) {
          let l = e.clientX - divx
          let t = e.clientY - divy
          el.style.left = l + 'px'
          el.style.top = t + 'px'

          robotPosition.value.left = l + 'px'
          robotPosition.value.top = t + 'px'
        }
      }

      mouseUpHandler = function (e) {
        document.removeEventListener('mousemove', mouseMoveHandler)
        document.removeEventListener('mouseup', mouseUpHandler)
        document.removeEventListener('keyup', keyUpHandler)

        if (isDragging) {
          setTimeout(() => {
            isDragging = false
          }, 10)
        }
      }

      keyUpHandler = function (e) {
        if (e.key === 'Escape' || e.keyCode === 27) {
          document.removeEventListener('mousemove', mouseMoveHandler)
          document.removeEventListener('mouseup', mouseUpHandler)
          document.removeEventListener('keyup', keyUpHandler)

          if (isDragging) {
            isDragging = false
          }
        }
      }

      document.addEventListener('mousemove', mouseMoveHandler)
      document.addEventListener('mouseup', mouseUpHandler)
      document.addEventListener('keyup', keyUpHandler)
    }

    el.addEventListener(
      'click',
      function (e) {
        if (isDragging) {
          e.stopPropagation()
          e.preventDefault()
        }
      },
      true
    )
  }

  onMounted(() => {
    defaultRobotAction()
  })

  // 对齐 101：Ctrl+E 切换高亮编辑模式
  onMounted(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true')) {
        return
      }
      if (!e.ctrlKey || e.altKey || e.shiftKey || e.metaKey) {
        return
      }
      if (e.key === 'e' || e.key === 'E') {
        e.preventDefault()
        if (isEditMode.value) {
          highlightBorderStyle.value.display = 'none'
          isEditMode.value = false
        } else {
          highlightBorderStyle.value.display = 'block'
          isEditMode.value = true
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    onUnmounted(() => {
      window.removeEventListener('keydown', handleKeyDown)
    })
  })

  const defaultRobotAction = () => {
    if (!robotContainer.value) {
      return
    }

    // 重置机器人位置到初始位置
    robotPosition.value = {
      top: '320px',
      left: '850px'
    }
    const customSequence: AnimationSequence = {
      id: 'customSequence',
      name: '自定义动画组合',
      steps: [{ imageKey: '1_2数字人正面面对观众', delay: 0, duration: 1000 }]
    }

    try {
      animationPlayer.playSequence(customSequence, robotContainer.value)
    } catch (error) {
      console.error('播放动画序列失败:', error)
    }
  }

  const handleRobotClick = () => {
    showMenu.value = !showMenu.value
  }

  // 演讲菜单项点击事件
  const handleSpeech = () => {
    if (hooksIsPlaying.value && !isPaused.value) {
      // 如果正在播放且未暂停，则暂停
      console.log('暂停演讲')
      pause()
      // 暂停时清空content并执行默认动作
      content.value = ''
      defaultRobotAction()
    } else if (isPaused.value) {
      // 如果已暂停，则继续播放
      console.log('继续演讲')
      resume()
    } else {
      // 如果未播放，则开始播放
      console.log('开始演讲')
      stop()
      play()
    }
    // 点击后关闭菜单
    showMenu.value = false
  }

  // 停止菜单项点击事件
  const handleStop = () => {
    console.log('停止演讲')
    stop()
    // 停止时清空content并执行默认动作
    content.value = ''
    defaultRobotAction()
    // 重置高亮边框样式
    highlightBorderStyle.value = {
      ...highlightBorderStyle.value,
      display: 'none'
    }
    // 点击后关闭菜单
    showMenu.value = false
  }

  const handleAIQA = (str: string = '') => {
    showMenu.value = false
    openAiChat(str)
  }

  const handleHide = () => {
    showMenu.value = false
    showRobot.value = false
  }

  const openAiChat = (query: string = '') => {
    if (showRobot.value) {
      // AI对话框毛玻璃效果宽高
      const dialogWidth = 1938
      const dialogHeight = 1042
      const op = {
        left: 950,
        top: 550,
        width: dialogWidth,
        height: dialogHeight,
        tag: 'AI对话框',
        id: 'ai-chat-container',
        style: {
          backdropFilter: 'blur(18px)',
          zIndex: 999,
          borderRadius: '26px',
          transform: 'scale(1)',
          transformOrigin: 'center center'
        },
        zIndex: 999,
        draggable: true,
        draggableClass: 'drag-container',
        animate: true,
        animateInClass: 'animate__animated animate__faster animate__zoomIn',
        animateOutClass: 'animate__animated animate__faster animate__zoomOut',
        onClose: () => {
          isAiChatOpen.value = false
          showRobot.value = true

          nextTick(() => {
            if (showRobot.value && robotContainer.value) {
              defaultRobotAction()
            }
          })
        }
      }
      showPopWindowV2(op, AIChat, { query })

      isAiChatOpen.value = true
      showRobot.value = false
    } else {
      callMethod(lib.busEnum.查询问题, query)
    }
  }

  registerMethod(lib.busEnum.openAiChat, openAiChat)
  // 参考101：提供隐藏机器人的总线方法，供退出步骤调用
  registerMethod(lib.busEnum.隐藏机器人, () => {
    // 隐藏数智人
    handleHide()
    setTimeout(() => {
      handleShowRobot()
    }, 0)
  })

  const handleShowRobot = () => {
    showRobot.value = true

    nextTick(() => {
      if (robotContainer.value) {
        defaultRobotAction()
      }
    })
  }

  let PublicMqtt = null
  const startMqtt = async () => {
    const userInfoRes = await commonApi.getUserInfo()
    const topic = 'AiMsg' + userInfoRes?.result?.user?.id
    PublicMqtt = new CreateMqtt(topic)
    PublicMqtt.init()
    PublicMqtt.link()
    getMessage()
  }

  const getMessage = () => {
    PublicMqtt.client.on('message', (topic, message) => {
      let str = message.toString()
      if (str.startsWith('"') && str.endsWith('"')) {
        str = str.substring(1, str.length - 1)
      }
      console.log(str, '接收到的数据')
      if (str === '唤醒机器人') {
        pause()
        if (showRobot.value) {
          defaultRobotAction()
        }
        content.value = ''
        playAudio.我在()
      } else if (str.includes('开始演讲')) {
        handleSpeech()
        playAudio.好的()
      } else if (str.includes('继续演讲')) {
        handleSpeech()
        playAudio.好的()
      } else if (str.includes('停止演讲')) {
        // 停止所有步骤和音频
        handleStop()
        playAudio.好的()
      } else if (str.includes('查询')) {
        callMethod(lib.busEnum.openAiChat, str)
        playAudio.好的()
      } else if (str.includes('打开')) {
        str = str.replace(/[，。！？；：]/g, '')
        str = str.replace('打开', '')
        callMethod(lib.busEnum.打开场景, str)
        playAudio.好的()
      }
    })
  }

  const unsubscribe = () => {
    if (PublicMqtt) {
      PublicMqtt.unsubscribes()
      PublicMqtt.over()
    }
  }

  onMounted(() => {
    startMqtt()
  })
  onUnmounted(() => {
    unsubscribe()
  })
</script>

<style lang="scss" scoped>
  .ai-robot-container {
    position: absolute;
    z-index: 999999999;
    width: 200px;
    height: 200px;
    transition: all 0.5s ease-in-out;
    .robot-wrapper {
      position: relative;
      width: 200px;
      height: 200px;
    }
    .robot-img {
      position: absolute;
      top: 0;
      left: 0;
      width: 200px;
      height: 200px;
      cursor: pointer;
    }
    .tech-menu {
      position: absolute;
      top: 10px;
      left: 140%;
      z-index: 20;
      display: flex;
      flex-direction: column;
      gap: 12px;
      opacity: 0;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      transform: translateX(-50%) translateY(20px);
      &.menu-visible {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }
      .menu-item {
        position: relative;
        display: flex;
        gap: 18px;
        align-items: center;
        min-width: 250px;
        padding: 18px 30px;
        cursor: pointer;
        background: linear-gradient(135deg, rgb(0 123 255 / 90%), rgb(0 86 179 / 90%));
        backdrop-filter: blur(10px);
        border: 1px solid rgb(255 255 255 / 20%);
        border-radius: 18px;
        box-shadow: 0 12px 48px rgb(0 123 255 / 30%), 0 6px 24px rgb(0 0 0 / 20%), inset 0 1px 0 rgb(255 255 255 / 10%);
        transition: all 0.3s ease;
        &:hover {
          background: linear-gradient(135deg, rgb(0 123 255 / 100%), rgb(0 86 179 / 100%));
          box-shadow: 0 18px 60px rgb(0 123 255 / 40%), 0 9px 30px rgb(0 0 0 / 30%), inset 0 1px 0 rgb(255 255 255 / 20%);
          transform: translateY(-3px) scale(1.02);
          .menu-glow {
            opacity: 1;
            transform: scale(1.2);
          }
        }
        &:active {
          transform: translateY(0) scale(0.98);
        }
        .menu-icon {
          font-size: 30px;
          filter: drop-shadow(0 3px 6px rgb(0 0 0 / 30%));
        }
        .menu-text {
          font-size: 24px;
          font-weight: 500;
          color: #ffffff;
          text-shadow: 0 3px 6px rgb(0 0 0 / 30%);
          letter-spacing: 0.75px;
        }
        .menu-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(circle at center, rgb(255 255 255 / 30%) 0%, transparent 70%);
          border-radius: 18px;
          opacity: 0;
          transition: all 0.3s ease;
        }
        &::before {
          position: absolute;
          inset: -1px;
          z-index: -1;
          content: '';
          background: linear-gradient(45deg, #00d4ff, #0099cc, #0066ff, #00d4ff);
          background-size: 400% 400%;
          border-radius: 19px;
          opacity: 0;
          transition: opacity 0.3s ease;
          animation: borderGlow 2s ease-in-out infinite;
        }
        &:hover::before {
          opacity: 1;
        }
      }
    }
    .speech-bubble {
      position: absolute;
      top: 0;
      right: -780px;
      z-index: 10;
      max-width: 800px;
      max-height: 300px;
      padding: 10px 15px;
      font-size: 22px;
      background: rgb(6 84 174 / 30%);
      backdrop-filter: blur(6px);
      border: 2px solid #e0e0e0;
      border-radius: 15px;
      box-shadow: inset 0 0 6px 1px rgb(255 255 255 / 69%);
      .bubble-content {
        max-height: 280px;
        overflow: hidden auto;
        font-size: 36px; // 字幕字体
        line-height: 1.4;
        color: #ffffff;
        word-wrap: break-word;
        &::-webkit-scrollbar {
          display: none;
          width: 4px;
        }
        .typer-container {
          &::-webkit-scrollbar {
            display: none;
            width: 4px;
          }
          &::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 2px;
          }
          &::-webkit-scrollbar-thumb {
            background: #c1c1c1;
            border-radius: 2px;
          }
          &::-webkit-scrollbar-thumb:hover {
            background: #a8a8a8;
          }
        }
      }
      .bubble-arrow {
        position: absolute;
        bottom: -8px;
        left: 80%;
        width: 0;
        height: 0;
        border-top: 8px solid #ffffff;
        border-right: 8px solid transparent;
        border-left: 8px solid transparent;
        &::before {
          position: absolute;
          bottom: 2px;
          left: -10px;
          width: 0;
          height: 0;
          content: '';
          border-top: 10px solid #e0e0e0;
          border-right: 10px solid transparent;
          border-left: 10px solid transparent;
        }
      }
    }
  }
  .hight-border {
    position: absolute;
    top: 200px;
    left: 200px;
    z-index: 9999998;
    width: 200px;
    height: 200px;
    background: transparent;
    border: 14px solid rgb(255 255 255 / 80%);
    border-radius: 38px;
    box-shadow: 0 0 20px rgb(255 255 255 / 60%), 0 0 40px rgb(255 255 255 / 40%), 0 0 60px rgb(255 255 255 / 20%), inset 0 0 20px rgb(255 255 255 / 40%),
      inset 0 0 40px rgb(255 255 255 / 20%);
    animation: glow-pulse 2s ease-in-out infinite alternate;
  }
   .open-ai-chat-btn {
     position: absolute;
     top: 320px;
     left: 960px;
     z-index: 9999999;
   }

  @keyframes glow-pulse {
    0% {
      box-shadow: 0 0 20px rgb(255 255 255 / 60%), 0 0 40px rgb(255 255 255 / 40%), 0 0 60px rgb(255 255 255 / 20%), inset 0 0 20px rgb(255 255 255 / 40%),
        inset 0 0 40px rgb(255 255 255 / 20%);
    }
    100% {
      box-shadow: 0 0 30px rgb(255 255 255 / 80%), 0 0 60px rgb(255 255 255 / 60%), 0 0 90px rgb(255 255 255 / 40%), inset 0 0 30px rgb(255 255 255 / 60%),
        inset 0 0 50px rgb(255 255 255 / 30%);
    }
  }

  @keyframes borderGlow {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }
</style>