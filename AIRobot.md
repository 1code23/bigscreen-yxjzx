# AIRobot 智能数字人系统技术文档

## 系统概述

AIRobot 是一个完整的智能数字人交互系统，由三个核心组件构成：AI聊天界面、数字人机器人、AI服务SDK。系统支持多模态交互，包括文本对话、语音输入、文件处理、图表展示等，为用户提供智能化的数字助手服务。

## 系统架构

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   AIRobot       │    │    AIChat       │    │  DifyJSSDK     │
│  (数字人界面)    │◄──►│   (对话界面)     │◄──►│   (AI服务)     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 核心组件详解

### 1. AIChat 组件 (`src/components/AIChat/index.vue`)

#### 功能描述
AI聊天对话的核心界面组件，提供完整的智能对话体验。

#### 主要特性
- **智能对话**：支持用户输入和AI回复
- **多模态输入**：文本、语音、文件上传
- **知识库查询**：文件处理和分析
- **对话管理**：历史记录、会话管理
- **智能建议**：问题建议、自动补全
- **思考链展示**：AI思维过程可视化

#### 核心实现方式

##### 1.1 对话状态管理
```typescript
// 对话列表状态
const list = ref<ChatItem[]>([])
// 输入值
const inputValue = ref('')
// 提交加载状态
const submitLoading = ref(false)
// 工具选择状态
const selectedTools = ref('')
// 文件选择状态
const selectedFiles = ref<FileItem[]>([])
```

##### 1.2 智能建议系统
```typescript
// 建议列表
const suggestions = ref<Suggestion[]>([])
// 显示建议状态
const showSuggestions = ref(false)
// 当前选中建议索引
const activeSuggestionIndex = ref(-1)

// 键盘导航处理
const handleKeydown = (event: KeyboardEvent) => {
  if (!showSuggestions.value || suggestions.value.length === 0) return
  
  const isNavigationKey = ['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(event.key)
  if (!isNavigationKey) return

  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      event.stopPropagation()
      // 循环选择：到达末尾时回到第一个
      if (activeSuggestionIndex.value >= suggestions.value.length - 1) {
        activeSuggestionIndex.value = 0
      } else {
        activeSuggestionIndex.value += 1
      }
      scrollToActiveItem()
      break
    // ... 其他按键处理
  }
}
```

##### 1.3 文件处理系统
```typescript
// 文件上传处理
const processFiles = async (files) => {
  for (const file of files) {
    const fileItem = {
      uid: Date.now().toString() + Math.random().toString(36).substr(2),
      name: file.name,
      size: file.size,
      type: getFileType(file.name),
      raw: file,
      status: 'ready' as const,
      progress: 0
    }

    addUploadFile(fileItem)
    // 立即上传文件
    await uploadFileToServer(fileItem)
  }
}

// 文件类型识别
function getFileType(fileName: string): string {
  const extension = fileName.split('.').pop()?.toUpperCase()
  if (!extension) return 'unknown'

  for (const [type, extensions] of Object.entries(FILE_TYPE_EXTENSIONS)) {
    if (extensions.includes(extension)) {
      return type
    }
  }
  return 'unknown'
}
```

##### 1.4 响应式布局
```vue
<template>
  <div class="ai-chat-contaienr">
    <!-- 拖拽区域 -->
    <div class="absolute top-0 left-0 w-full h80 bg-transparent cursor-move drag-container"></div>
    
    <!-- 数字人动画 -->
    <div class="!absolute -top-100 -left-50 w300 h300 z-999">
      <img src="@/assets/aiRobot/5-2-1-正面-思考.gif" 
           class="w300 h300" 
           v-if="lastThinkingStatus === 'thinking'" />
      <img src="@/assets/aiRobot/1.2-数字人正面面对观众.gif" 
           class="w300 h300" 
           v-else />
    </div>

    <!-- 对话内容区域 -->
    <div class="flex gap-78" :class="{ 'collapsed-layout': isHistoryCollapsed }">
      <div class="flex-1" :class="{ 'history-collapsed': !isHistoryCollapsed }">
        <BubbleList :list="list" :style="{ maxHeight: maxHeight + 'px' }">
          <!-- 思考链展示 -->
          <template #header="{ item }">
            <Thinking v-if="item.thinkingStatus"
                     :content="item.thinkingContent"
                     :status="item.thinkingStatus"
                     auto-collapse
                     class="thinking-chain-warp"
                     color="#333333"
                     max-width="1700px"
                     @change="handleThinkingChange" />
          </template>
          
          <!-- 对话内容 -->
          <template #content="{ item }">
            <div v-if="item.role === 'user'">
              <XMarkdown :markdown="item.content" class="markdown-block" />
            </div>
            <Answer v-else :key="item.key" 
                   :content="item.content" 
                   :timestamp="item.timestamp" 
                   :loading="item.loading" />
          </template>
          
          <!-- 图表展示 -->
          <template #footer="{ item }">
            <div v-if="item.echartsJSONData" class="echarts-container">
              <ZnChart :key="item.key" 
                      :option="item.echartsJSONData" 
                      width="800px" 
                      height="600px" />
            </div>
          </template>
        </BubbleList>
      </div>
    </div>
  </div>
</template>
```

### 2. AIRobot 组件 (`src/components/AIRobot/index.vue`)

#### 功能描述
数字人机器人的主要界面组件，提供数字人展示、动画控制、菜单交互等功能。

#### 主要特性
- **数字人展示**：3D数字人形象，多种动画状态
- **智能菜单**：科技感悬浮菜单，功能快捷入口
- **动画控制**：复杂的动画序列管理
- **语音交互**：语音播放、暂停、停止控制
- **MQTT通信**：实时消息订阅和处理
- **高亮显示**：动态高亮功能区域

#### 核心实现方式

##### 2.1 数字人状态管理
```typescript
// 机器人显示状态
const showRobot = ref(true)
// 菜单显示状态
const showMenu = ref(false)
// 机器人位置
const robotPosition = ref({
  top: '900px',
  left: '10840px'
})
// 高亮边框样式
const highlightBorderStyle = ref({
  top: '220px',
  left: '1300px',
  width: '1300px',
  height: '1580px',
  display: 'none'
})
```

##### 2.2 拖拽功能实现
```typescript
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

    // 获取鼠标点击处分别与div左边和上边的距离
    let divx = e.clientX - el.offsetLeft
    let divy = e.clientY - el.offsetTop

    // 清理之前可能残留的事件监听器
    if (mouseMoveHandler) {
      document.removeEventListener('mousemove', mouseMoveHandler)
    }
    if (mouseUpHandler) {
      document.removeEventListener('mouseup', mouseUpHandler)
    }

    // 添加鼠标移动事件监听器
    mouseMoveHandler = function (e) {
      if (Math.abs(e.clientX - startX) > 5 || Math.abs(e.clientY - startY) > 5) {
        isDragging = true
      }
      
      if (isDragging) {
        el.style.left = e.clientX - divx + 'px'
        el.style.top = e.clientY - divy + 'px'
      }
    }

    // 添加鼠标松开事件监听器
    mouseUpHandler = function () {
      document.removeEventListener('mousemove', mouseMoveHandler)
      document.removeEventListener('mouseup', mouseUpHandler)
      mouseMoveHandler = null
      mouseUpHandler = null
    }

    document.addEventListener('mousemove', mouseMoveHandler)
    document.addEventListener('mouseup', mouseUpHandler)
  }
}
```

##### 2.3 智能菜单系统
```vue
<template>
  <!-- 科技感菜单 -->
  <div class="tech-menu" v-if="showMenu" :class="{ 'menu-visible': showMenu }">
    <div class="menu-item" @click="handleSpeech">
      <div class="menu-icon">
        {{ hooksIsPlaying && !isPaused ? '⏸️' : '🎤' }}
      </div>
      <span class="menu-text">
        {{ hooksIsPlaying && !isPaused ? '暂停' : '演讲' }}
      </span>
      <div class="menu-glow"></div>
    </div>
    
    <div class="menu-item" @click="handleStop" v-if="hooksIsPlaying">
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
</template>
```

##### 2.4 AI问答集成
```typescript
// AI问答菜单项点击事件
const handleAIQA = (str: string = '') => {
  showMenu.value = false
  console.log('打开AI问答')
  openAiChat(str)
}

const openAiChat = (query: string = '') => {
  if (showRobot.value) {
    const op = {
      left: 6200,
      top: 840,
      width: 1938,
      height: 1042,
      tag: 'AI对话框',
      id: 'ai-chat-container',
      style: {
        backdropFilter: 'blur(18px)',
        zIndex: 999,
        borderRadius: '26px',
        transform: 'scale(1.5)',
        transformOrigin: 'center center'
      },
      zIndex: 999,
      draggable: true,
      draggableClass: 'drag-container',
      animate: true,
      animateInClass: 'animate__animated animate__faster animate__zoomIn',
      animateOutClass: 'animate__animated animate__faster animate__zoomOut',
      onClose: () => {
        console.log('关闭')
        showRobot.value = true
        nextTick(() => {
          defaultRobotAction()
        })
      }
    }
    showPopWindowV2(op, AIChat, { query })
    showRobot.value = false
  } else {
    callMethod(lib.busEnum.查询问题, query)
  }
}
```

##### 2.5 MQTT通信集成
```typescript
// MQTT通信
let PublicMqtt = null
const startMqtt = () => {
  // 设置订阅地址
  PublicMqtt = new CreateMqtt('AiMsg101')
  // 初始化mqtt
  PublicMqtt.init()
  
  // 订阅消息
  PublicMqtt.subscribe('AiMsg101', (topic, message) => {
    console.log('收到MQTT消息:', topic, message)
    // 处理接收到的消息
    handleMqttMessage(message)
  })
}

// 消息处理
const handleMqttMessage = (message) => {
  try {
    const data = JSON.parse(message)
    // 根据消息类型执行相应操作
    switch (data.type) {
      case 'speech':
        handleSpeechMessage(data)
        break
      case 'animation':
        handleAnimationMessage(data)
        break
      case 'ai_qa':
        handleAIQAMessage(data)
        break
      default:
        console.log('未知消息类型:', data.type)
    }
  } catch (error) {
    console.error('解析MQTT消息失败:', error)
  }
}
```

### 3. DifyJSSDK (`public/DifyJSSDK/`)

#### 功能描述
AI服务的JavaScript SDK，提供完整的AI对话、文件处理、工作流管理等API接口。

#### 主要特性
- **AI对话API**：完整的对话服务接口
- **流式响应**：实时流式对话响应
- **对话管理**：对话CRUD操作
- **文件处理**：文件上传、下载、管理
- **反馈系统**：消息反馈、评分
- **工作流支持**：复杂工作流和节点管理

#### 核心实现方式

##### 3.1 聊天客户端创建
```typescript
// 创建聊天客户端
const chatClient = new window.DifyChatboxSDK.ChatClientWeb(
  'http://172.16.192.119:3012/api', 
  appKey.value
)

// 设置会话ID
chatClient.setSessionId(userId)

// 获取对话列表
const conversationList = await chatClient.getConversations()
```

##### 3.2 对话管理操作
```typescript
// 获取对话消息
const getConversationMessages = async (conversationId: string) => {
  const chatClient = new window.DifyChatboxSDK.ChatClientWeb(
    'http://172.16.192.119:3012/api', 
    appKey.value
  )
  chatClient.setSessionId(userId)
  currentConversationId.value = conversationId

  // 获取对话消息，参数：conversationId, first_id(可选), limit(可选，默认20)
  const messages = await chatClient.getConversationMessages(conversationId, null, 100)
  return messages
}

// 删除对话
const deleteConversation = async (conversationId: string) => {
  const chatClient = new window.DifyChatboxSDK.ChatClientWeb(
    'http://172.16.192.119:3012/api', 
    appKey.value
  )
  chatClient.setSessionId(userId)
  await chatClient.deleteConversation(conversationId)
}
```

##### 3.3 文件上传处理
```typescript
// 上传文件到服务器
const uploadFileToServer = async (fileItem) => {
  if (!fileItem.raw) return false
  
  const chatDifyInstance = new window.DifyChatboxSDK.ChatClientWeb(
    'http://172.16.192.119:3012/api', 
    appKey.value
  )
  
  try {
    // 更新状态为上传中
    updateFileStatus(fileItem.uid, 'uploading', 0)

    // 模拟上传进度
    const progressInterval = setInterval(() => {
      const file = uploadedFiles.value.find((f) => f.uid === fileItem.uid)
      if (file && file.progress < 90) {
        updateFileStatus(fileItem.uid, 'uploading', file.progress + 10)
      }
    }, 100)

    // 调用Dify文件上传接口
    const response = await chatDifyInstance.fileUpload(fileItem.raw)

    clearInterval(progressInterval)

    if (response && response.id) {
      updateFileStatus(fileItem.uid, 'success', 100, response.id)
      ElMessage.success(`文件 ${fileItem.name} 上传成功`)
      return true
    } else {
      throw new Error('上传响应格式错误')
    }
  } catch (error) {
    updateFileStatus(fileItem.uid, 'error', 0)
    ElMessage.error(`文件 ${fileItem.name} 上传失败: ${error.message}`)
    return false
  }
}
```

## 应用场景

### 1. 智能客服系统
- **场景描述**：企业官网、电商平台的智能客服
- **功能特点**：24/7在线服务、多语言支持、智能问题解答
- **实现方式**：AIRobot提供数字人形象，AIChat处理对话，DifyJSSDK提供AI能力

### 2. 知识库查询助手
- **场景描述**：企业内部知识管理、文档查询
- **功能特点**：文件上传、智能分析、多格式支持
- **实现方式**：支持PDF、Word、Excel等格式，AI自动提取关键信息

### 3. 数字人演讲助手
- **场景描述**：会议演讲、产品发布会、培训课程
- **功能特点**：动态演讲、内容生成、实时互动
- **实现方式**：预设演讲内容，支持实时语音合成和动画同步

### 4. 实时交互系统
- **场景描述**：直播互动、在线教育、远程会议
- **功能特点**：实时响应、多用户支持、动态内容生成
- **实现方式**：MQTT实时通信，支持多用户并发交互

### 5. 多模态对话系统
- **场景描述**：综合信息查询、创意内容生成
- **功能特点**：文本、语音、图像、文件多模态输入
- **实现方式**：集成多种AI模型，支持跨模态理解和生成

## 技术架构特点

### 1. 模块化设计
- 三个核心组件职责明确，相互独立
- 通过事件总线进行组件间通信
- 支持组件的单独开发和测试

### 2. 响应式架构
- Vue 3 Composition API
- 响应式状态管理
- 自动依赖追踪和更新

### 3. 实时通信
- MQTT协议支持
- WebSocket实时连接
- 事件驱动的消息处理

### 4. 可扩展性
- 插件化架构设计
- 支持自定义AI模型接入
- 灵活的配置和定制

### 5. 用户体验
- 流畅的动画效果
- 直观的交互设计
- 智能的响应机制

## 部署和配置

### 1. 环境要求
- Node.js 16.20.2+
- Vue 3.4+
- 支持ES6+的现代浏览器

### 2. 依赖安装
```bash
pnpm install
```

### 3. 开发环境启动
```bash
pnpm dev
```

### 4. 生产环境构建
```bash
pnpm build
```

### 5. 配置说明
- AI服务地址配置
- MQTT服务器配置
- 文件上传配置
- 动画资源路径配置

## 总结

AIRobot智能数字人系统是一个功能完整、技术先进的AI交互解决方案。通过三个核心组件的协同工作，系统能够提供自然、智能、多模态的用户交互体验。系统设计注重模块化、可扩展性和用户体验，适用于多种商业和技术场景。

该系统的成功实现展示了现代前端技术在AI应用中的强大能力，为构建下一代智能交互界面提供了重要的技术参考和实践经验。
