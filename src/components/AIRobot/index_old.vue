<template>
  <div>
    <div class="ai-robot-container" v-drag :style="robotPosition">
      <!-- <img src="@/assets/AiRobot/2.gif" class="w240 h240 absolute top-0 left-0" v-if="submitLoading" /> -->
      <div class="robot-wrapper">
        <div class="speech-bubble" v-if="content">
          <div class="bubble-content" ref="bubbleContent" @wheel="handleUserScroll">
            {{ content }}
            <!-- <el-x-typewriter :content="content" :typing="{ interval: 120 }" /> -->
          </div>
          <div class="bubble-arrow"></div>
        </div>
        <!-- <img src="@/assets/AiRobot/1.gif" class="robot-img" @click="handleClick" /> -->
        <img :src="robotImg" class="robot-img" @click="handleClick" />
      </div>
      <el-button type="primary" @click="handleTest">开场白</el-button>
      <el-button type="primary" @click="handleTest2">语音测试</el-button>
    </div>
    <!-- iframe弹窗 -->
    <div v-if="showIframe" class="iframe-overlay" @click="closeIframe">
      <div class="iframe-container" @click.stop>
        <div class="iframe-header">
          <button class="close-btn" @click="closeIframe">×</button>
        </div>
        <iframe :src="iframeUrl" class="iframe-content" frameborder="0" allowfullscreen></iframe>
      </div>
    </div>
    <MagnifyingGlass
      :visible="glassVisible"
      :x="glassData.x"
      :y="glassData.y"
      :width="glassData.width"
      :height="glassData.height"
      :zoomLevel="glassData.zoomLevel"
    ></MagnifyingGlass>
  </div>
</template>

<script>
  import audio1 from '@/assets/AiRobot/audio/开场白.mp3'
  import audio2 from '@/assets/AiRobot/audio/设施介绍.mp3'
  import audio3 from '@/assets/AiRobot/audio/好的.mp3'
  import audio4 from '@/assets/AiRobot/audio/我在.mp3'
  import robotImg1 from '@/assets/AiRobot/1.gif'
  import robotImg2 from '@/assets/AiRobot/2.gif'
  import robotImg3 from '@/assets/AiRobot/3.gif'
  import robotImg4 from '@/assets/AiRobot/4.gif'
  import robotImg5 from '@/assets/AiRobot/5.gif'
  import MagnifyingGlass from '@/components/MagnifyingGlass/index.vue'
  import CreateMqtt from '@/utils/mqtt'
  export default {
    components: {
      MagnifyingGlass
    },
    directives: {
      drag(el) {
        let isDragging = false
        let startX, startY
        let mouseMoveHandler = null
        let mouseUpHandler = null
        let keyUpHandler = null

        el.onmousedown = function(e) {
          isDragging = false
          startX = e.clientX
          startY = e.clientY

          // 获取鼠标点击处分别与div左边和上边的距离：鼠标位置-div位置
          var divx = e.clientX - el.offsetLeft
          var divy = e.clientY - el.offsetTop

          // 清理之前可能残留的事件监听器
          if (mouseMoveHandler) {
            document.removeEventListener('mousemove', mouseMoveHandler)
          }
          if (mouseUpHandler) {
            document.removeEventListener('mouseup', mouseUpHandler)
          }
          if (keyUpHandler) {
            document.removeEventListener('keyup', keyUpHandler)
          }

          mouseMoveHandler = function(e) {
            // 判断是否开始拖拽（移动距离超过5px才算拖拽）
            if (!isDragging && (Math.abs(e.clientX - startX) > 5 || Math.abs(e.clientY - startY) > 5)) {
              isDragging = true
            }

            if (isDragging) {
              // 获取移动后div的位置：鼠标位置-divx/divy
              var l = e.clientX - divx
              var t = e.clientY - divy
              el.style.left = l + 'px'
              el.style.top = t + 'px'
            }
          }

          mouseUpHandler = function(e) {
            document.removeEventListener('mousemove', mouseMoveHandler)
            document.removeEventListener('mouseup', mouseUpHandler)
            document.removeEventListener('keyup', keyUpHandler)

            // 如果发生了拖拽，阻止后续的点击事件
            if (isDragging) {
              setTimeout(() => {
                isDragging = false
              }, 10)
            }
          }

          // ESC键取消拖拽
          keyUpHandler = function(e) {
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

        // 在点击事件中检查是否正在拖拽
        el.addEventListener(
          'click',
          function(e) {
            if (isDragging) {
              e.stopPropagation()
              e.preventDefault()
            }
          },
          true
        )
      }
    },
    data() {
      return {
        submitLoading: false,
        showIframe: false,
        iframeUrl: 'http://172.16.192.119/ai-chat/#/',
        content: '',
        autoScroll: true,
        userScrollTimer: null,
        scrollObserver: null,
        audioList: {
          开场白: new Audio(audio1),
          设施介绍: new Audio(audio2),
          好的: new Audio(audio3),
          我在: new Audio(audio4)
        },
        currentAudio: null,
        robotStateMap: {
          站立: robotImg1,
          左歪说话: robotImg2,
          右歪说话: robotImg3,
          左歪摸头: robotImg4,
          右歪摸头: robotImg5
        },
        robotCurrentState: '站立',
        robotPosition: {
          bottom: '100px',
          right: '2200px'
        },
        mqttClient: null,
        isConnected: false,
        reconnectAttempts: 0,
        maxReconnectAttempts: 5,
        glassVisible: false,
        glassData: {
          x: 0,
          y: 0,
          width: 0,
          height: 0,
          zoomLevel: 1.1
        },
        steps: [
          {
            robotPosition: { inset: '503px 2200px 100px 1499px' },
            robotState: '左歪说话',
            audio: '设施介绍',
            glassData: {
              x: 650,
              y: 335,
              width: 600,
              height: 160,
              zoomLevel: 1.3
            }
          },
          {
            robotPosition: { inset: '569px 2200px 100px 718px' },
            robotState: '右歪说话',
            audio: '设施介绍',
            glassData: {
              x: 30,
              y: 335,
              width: 600,
              height: 700,
              zoomLevel: 1.1
            }
          }
        ],
        currentTime: 0,
        timeTrackingInterval: null,
        // 响应式的音频时间
        audioCurrentTimes: {
          开场白: 0,
          设施介绍: 0,
          好的: 0,
          我在: 0
        },
        audioDurations: {
          开场白: 0,
          设施介绍: 0,
          好的: 0,
          我在: 0
        }
      }
    },
    mounted() {
      this.initScrollObserver()
      // setTimeout(() => {
      //   this.startAudio1()
      // }, 5000)
      // 为每个音频添加事件监听器
      Object.entries(this.audioList).forEach(([name, audio]) => {
        // 播放结束监听器
        audio.addEventListener('ended', () => {
          this.robotCurrentState = '站立'
          this.audioCurrentTimes[name] = 0
        })

        // 时间更新监听器（响应式更新）
        audio.addEventListener('timeupdate', () => {
          this.audioCurrentTimes[name] = audio.currentTime
        })

        // 加载完成监听器（获取总时长）
        audio.addEventListener('loadedmetadata', () => {
          this.audioDurations[name] = audio.duration
        })

        // 播放开始监听器
        audio.addEventListener('play', () => {
          console.log(`🎵 开始播放: ${name}`)
        })

        // 暂停监听器
        audio.addEventListener('pause', () => {
          console.log(`⏸️ 暂停播放: ${name}`)
        })
      })

      this.connect()
    },
    beforeDestroy() {
      if (this.userScrollTimer) {
        clearTimeout(this.userScrollTimer)
      }
      if (this.scrollObserver) {
        this.scrollObserver.disconnect()
      }
      // 清理MQTT连接
      if (this.mqttClient) {
        this.mqttClient.over()
        this.mqttClient = null
      }
    },
    watch: {
      content() {
        // 内容变化时重新初始化观察器
        this.$nextTick(() => {
          this.autoScroll = true
          this.initScrollObserver()
          this.scrollToBottom()
        })
      },
      currentTime2(val) {
        if (val < 5) {
          this.robotCurrentState = 0
        } else {
          this.robotCurrentState = 1
        }
        const data = this.steps[this.robotCurrentState]
        if (data) {
          this.glassVisible = true
          this.robotPosition = data.robotPosition
          this.robotCurrentState = data.robotState
          this.glassData = data.glassData
        }
      }
    },
    computed: {
      robotImg() {
        return this.robotStateMap[this.robotCurrentState]
      },
      currentTime2() {
        return this.audioCurrentTimes.设施介绍.toFixed(2)
      },
      // 开场白音频的当前时间
      openingAudioTime() {
        return this.audioCurrentTimes.开场白.toFixed(2)
      },
      // 设施介绍音频的当前时间
      facilityAudioTime() {
        return this.audioCurrentTimes.设施介绍.toFixed(2)
      },
      // 开场白音频的播放进度
      openingProgress() {
        const duration = this.audioDurations.开场白
        const current = this.audioCurrentTimes.开场白
        return duration > 0 ? ((current / duration) * 100).toFixed(1) + '%' : '0%'
      },
      // 设施介绍音频的播放进度
      facilityProgress() {
        const duration = this.audioDurations.设施介绍
        const current = this.audioCurrentTimes.设施介绍
        return duration > 0 ? ((current / duration) * 100).toFixed(1) + '%' : '0%'
      },
      // 当前播放的音频名称
      currentPlayingAudio() {
        for (const [name, audio] of Object.entries(this.audioList)) {
          if (!audio.paused && !audio.ended) {
            return name
          }
        }
        return null
      }
    },
    methods: {
      async connect() {
        try {
          console.log('🔌 AIRobot正在连接MQTT服务器...')

          // 如果已经有连接，先断开
          if (this.mqttClient) {
            this.mqttClient.over()
            this.mqttClient = null
          }

          // 创建MQTT客户端实例
          this.mqttClient = new CreateMqtt('AiMsg101')

          // 初始化MQTT客户端
          this.mqttClient.init()

          // 检查客户端是否初始化成功
          if (!this.mqttClient.client) {
            throw new Error('MQTT客户端初始化失败')
          }

          // 设置连接成功回调
          this.mqttClient.client.on('connect', () => {
            this.isConnected = true
            this.reconnectAttempts = 0
            console.log('✅ AIRobot MQTT连接成功')
            console.log(`📡 已订阅主题: AiMsg101`)
          })

          // 设置错误回调
          this.mqttClient.client.on('error', (error) => {
            this.isConnected = false
            console.error('❌ AIRobot MQTT连接错误:', error.message || error)
          })

          // 设置关闭回调
          this.mqttClient.client.on('close', () => {
            this.isConnected = false
            console.log('🔌 AIRobot MQTT连接已关闭')
          })

          // 设置重连回调
          this.mqttClient.client.on('reconnect', () => {
            this.reconnectAttempts++
            console.log(`🔄 AIRobot MQTT重连中... (第${this.reconnectAttempts}次)`)

            if (this.reconnectAttempts > this.maxReconnectAttempts) {
              console.error('❌ AIRobot MQTT重连次数超过限制，停止重连')
              this.mqttClient.client.end()
            }
          })

          // 设置消息接收回调（关键：只绑定一次，不调用get()）
          this.mqttClient.client.on('message', (topic, message) => {
            console.log(`📨 AIRobot收到MQTT消息: ${topic} - ${message.toString()}`)
            // 处理接收到的消息
            this.handleMqttMessage(topic, message.toString())
          })

          // 连接并订阅（关键：不调用get()方法，避免重复绑定message事件）
          this.mqttClient.link()

          console.log('🚀 AIRobot MQTT客户端初始化完成')
        } catch (error) {
          this.isConnected = false
          console.error('❌ AIRobot MQTT连接失败:', error.message || error)
        }
      },
      // 处理MQTT消息
      handleMqttMessage(topic, message) {
        console.log(`🤖 AIRobot处理MQTT消息 - 主题: ${topic}, 内容: ${message}`)
        if (message.includes('介绍') && message.includes('设施')) {
          this.audioList.好的.play()
          setTimeout(() => {
            this.startAudio2()
          }, 1000)
        } else if (message.includes('查询') || message.includes('查找')) {
          this.audioList.好的.play()
          this.iframeUrl = 'http://172.16.192.119/ai-chat/#/?q=' + message
          this.showIframe = true
        } else if (message.includes('小智')) {
          this.audioList.我在.play()
          if (this.currentAudio) {
            this.audioList[this.currentAudio].pause()
          }
        } else if (message.includes('继续')) {
          if (this.currentAudio) {
            this.audioList[this.currentAudio].play()
          }
        }
      },
      handleClick() {
        this.showIframe = true
      },
      closeIframe() {
        this.showIframe = false
      },
      handleUserScroll() {
        // 用户主动滚动时，暂停自动滚动
        this.autoScroll = false

        // 清除之前的定时器
        if (this.userScrollTimer) {
          clearTimeout(this.userScrollTimer)
        }

        // 3秒后恢复自动滚动
        this.userScrollTimer = setTimeout(() => {
          this.autoScroll = true
          this.scrollToBottom()
        }, 3000)
      },
      scrollToBottom() {
        if (this.autoScroll && this.$refs.bubbleContent) {
          this.$nextTick(() => {
            const element = this.$refs.bubbleContent
            element.scrollTop = element.scrollHeight
          })
        }
      },
      initScrollObserver() {
        if (!this.$refs.bubbleContent) return

        // 使用 MutationObserver 监听内容变化
        this.scrollObserver = new MutationObserver(() => {
          if (this.autoScroll) {
            this.scrollToBottom()
          }
        })

        this.scrollObserver.observe(this.$refs.bubbleContent, {
          childList: true,
          subtree: true,
          characterData: true
        })
      },
      startAudio1() {
        this.currentAudio = '开场白'
        this.audioList.开场白.play()
        this.content = `尊敬的各位领导好！欢迎来到上海城建城市运营数字化管控中心参观和交流！
上海城建城市运营是国内首个命名城市运营的大型国企。集团以半个世纪积累的管养经验和数字化管理手段，为业主提供高于国家和行业标准的设施全生命周期运营服务。
围绕上海“一网统管”的城市智慧治理目标，集团打造了国内首个超大城市路网级管控平台——智慧运管平台，集设施资产与各类业务管理于一体，真正实现“一屛观设施，一网管运维”。`
        this.robotCurrentState = '左歪说话'
      },
      startAudio2() {
        this.currentAudio = '设施介绍'
        this.audioList.设施介绍.play()
        this.content = `大屏左侧是设施资产区。运营集团目前总运管里程已经有三千两百多公里，包括了传统的隧道、桥梁、快速路、高速、城市道路等基础业务，近年来还开拓了轨交、机场设施等新兴领域的服务。总共管养了129个设施，服务30个业主，覆盖国内7个省市。从大屏的中央可以看到我们在江苏、浙江、福建、广东、河南、四川等地均有管养设施。点击其中比较具有代表性的浙江为例，可以看到我们在嘉兴、湖州、绍兴等地的设施，以及其中有一条比较有代表性的设施——杭州文一路隧道，他是集团首个全生命周期运维的项目，从前期的设计施工到后期的养护运营集团全程参与。`
        this.robotCurrentState = '右歪说话'
      },
      stopAudio() {
        Object.entries(this.audioList).forEach(([name, audio]) => {
          audio.pause()
          audio.currentTime = 0
          // 重置响应式数据
          this.audioCurrentTimes[name] = 0
        })
      },
      handleTest() {
        this.stopAudio()
        setTimeout(() => {
          this.startAudio1()
        }, 100)
      },
      handleTest2() {

      },
      // 获取响应式的音频时间信息
      getReactiveAudioTime(audioName) {
        return {
          currentTime: this.audioCurrentTimes[audioName] || 0,
          duration: this.audioDurations[audioName] || 0,
          progress:
            this.audioDurations[audioName] > 0
              ? ((this.audioCurrentTimes[audioName] / this.audioDurations[audioName]) * 100).toFixed(2) + '%'
              : '0%'
        }
      },

      // 获取当前播放音频的响应式信息
      getCurrentPlayingAudioInfo() {
        for (const [name, audio] of Object.entries(this.audioList)) {
          if (!audio.paused && !audio.ended) {
            return {
              name,
              ...this.getReactiveAudioTime(name)
            }
          }
        }
        return null
      }
    }
  }
</script>

<style lang="scss" scoped>
  .ai-robot-container {
    position: absolute;
    width: 240px;
    height: 240px;
    z-index: 999;
    transition: all 0.5s ease-in-out;

    .robot-wrapper {
      position: relative;
      width: 100%;
      height: 100%;
    }

    .robot-img {
      height: 220px;
      position: absolute;
      top: 15px;
      left: 89px;
      cursor: pointer;
    }

    .speech-bubble {
      position: absolute;
      bottom: 240px;
      left: 0px;
      background: #ffffff;
      border: 2px solid #e0e0e0;
      border-radius: 15px;
      padding: 10px 15px;
      max-width: 300px;
      max-height: 200px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      z-index: 10;

      .bubble-content {
        font-size: 18px;
        color: #333;
        line-height: 1.4;
        word-wrap: break-word;
        max-height: 180px;
        overflow-y: auto;

        &::-webkit-scrollbar {
          width: 4px;
          display: none;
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

      .bubble-arrow {
        position: absolute;
        bottom: -8px;
        left: 80%;
        width: 0;
        height: 0;
        border-left: 8px solid transparent;
        border-right: 8px solid transparent;
        border-top: 8px solid #ffffff;

        &::before {
          content: '';
          position: absolute;
          bottom: 2px;
          left: -10px;
          width: 0;
          height: 0;
          border-left: 10px solid transparent;
          border-right: 10px solid transparent;
          border-top: 10px solid #e0e0e0;
        }
      }
    }
  }
  // iframe弹窗样式
  .iframe-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    z-index: 9999;
    display: flex;
    justify-content: center;
    align-items: center;

    .iframe-container {
      position: relative;
      width: 1800px;
      height: 1200px;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);

      .iframe-header {
        position: absolute;
        top: 0;
        right: 0;
        z-index: 10;
        padding: 10px;

        .close-btn {
          width: 30px;
          height: 30px;
          background: #ff4757;
          color: white;
          border: none;
          border-radius: 50%;
          font-size: 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;

          &:hover {
            background: #ff3742;
          }
        }
      }

      .iframe-content {
        width: 100%;
        height: 100%;
        border: none;
      }
    }
  }
</style>
