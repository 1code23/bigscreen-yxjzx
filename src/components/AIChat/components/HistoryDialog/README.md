# HistoryDialog 历史对话框组件

## 功能描述

HistoryDialog 是一个用于显示和管理AI对话历史记录的组件。支持搜索、分组显示、选择模式、折叠展开等功能。

## 功能特性

- ✅ 历史对话列表展示
- ✅ 按时间分组（今天、最近7天、更早）
- ✅ 搜索历史对话功能
- ✅ 折叠/展开功能
- ✅ 选择模式切换
- ✅ 批量选择和操作
- ✅ 响应式设计
- ✅ 优雅的交互动画

## 组件接口

### Props

| 属性名 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| historyData | `any[]` | `[]` | 历史对话数据 |
| collapsed | `boolean` | `false` | 是否折叠状态 |
| deleteCallback | `(selectedIds: string[]) => Promise<void>` | `undefined` | 批量删除回调函数 |

### Events

| 事件名 | 参数 | 说明 |
|--------|------|------|
| selectHistory | `item: any` | 选择历史对话时触发 |
| toggleCollapse | - | 切换折叠状态时触发 |
| confirmSelection | `selectedIds: string[]` | 确认选择时触发 |

### 历史对话数据格式

```typescript
interface HistoryItem {
  id: string                 // 对话ID
  name: string               // 对话名称
  title?: string             // 对话标题（兼容字段）
  introduction?: string      // 对话介绍
  created_at: number         // 创建时间戳
  updated_at: number         // 更新时间戳
  status?: string            // 状态
  inputs?: any               // 输入参数
}
```

## 使用示例

### 基础用法

```vue
<template>
  <HistoryDialog
    :history-data="historyData"
    :collapsed="isCollapsed"
    :delete-callback="handleDeleteConversations"
    @select-history="handleSelectHistory"
    @toggle-collapse="handleToggleCollapse"
    @confirm-selection="handleConfirmSelection" />
</template>

<script setup>
import { ref } from 'vue'
import HistoryDialog from '@/components/AIChat/components/HistoryDialog/index.vue'

const isCollapsed = ref(false)
const historyData = ref([
  {
    id: '1',
    name: '关于Vue3的问题',
    introduction: '讨论Vue3的新特性',
    created_at: 1672531200,
    status: 'active'
  },
  {
    id: '2',
    name: 'TypeScript类型定义',
    introduction: '如何定义复杂的TypeScript类型',
    created_at: 1672444800,
    status: 'active'
  }
])

const handleSelectHistory = (item) => {
  console.log('选择历史对话:', item)
}

const handleToggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}

const handleConfirmSelection = (selectedIds) => {
  console.log('确认选择的对话ID:', selectedIds)
}

// 批量删除回调函数
const handleDeleteConversations = async (selectedIds) => {
  try {
    // 这里实现实际的删除逻辑
    console.log('删除对话:', selectedIds)
    // 例如调用API删除
    // await api.deleteConversations(selectedIds)

    // 删除成功后更新本地数据
    historyData.value = historyData.value.filter(
      item => !selectedIds.includes(item.id)
    )
  } catch (error) {
    console.error('删除失败:', error)
    throw error // 重新抛出错误，让组件显示错误消息
  }
}
</script>
```

### 在AIChat中的用法

```vue
<template>
  <div class="ai-chat-container">
    <div class="flex gap-78" :class="{ 'collapsed-layout': isHistoryCollapsed }">
      <HistoryDialog 
        :history-data="historyList"
        :collapsed="isHistoryCollapsed"
        @select-history="handleSelectHistory"
        @toggle-collapse="toggleHistoryCollapse"
        @confirm-selection="handleConfirmSelection" />
      
      <div class="flex-1">
        <!-- 对话内容区域 -->
      </div>
    </div>
  </div>
</template>
```

## 组件行为

### 时间分组逻辑

- **今天**: 显示当天创建的对话
- **最近7天**: 显示7天内（不包括今天）创建的对话
- **更早**: 显示7天前创建的对话

### 搜索功能

- 支持按对话名称搜索
- 支持按对话介绍内容搜索
- 实时过滤，无需点击搜索按钮
- 搜索结果保持分组结构

### 选择模式

- 点击工具栏的"选择模式"进入批量选择
- 支持多选历史对话项
- 底部显示选择统计和操作按钮
- 可确认选择或取消操作

### 批量删除功能

- 在选择模式下点击"确定"按钮直接执行批量删除
- 显示删除进度提示
- 删除成功后自动刷新历史列表并退出选择模式
- 删除失败时显示错误信息并保持选择状态

### 折叠功能

- 点击右侧折叠按钮可收起/展开对话框
- 折叠时宽度变为0，完全隐藏
- 折叠按钮始终可见，方便重新展开

## 样式特性

### 视觉设计

- 现代化毛玻璃效果
- 柔和的渐变背景
- 悬停动画效果
- 圆角设计风格

### 响应式支持

- 自适应容器高度
- 滚动条样式优化
- 移动端友好的交互

### 主题色彩

- 主背景：`#f6faff`
- 卡片背景：半透明白色
- 主色调：`#409eff`
- 文本色：深灰色系统

## 目录结构

```
HistoryDialog/
├── index.vue              # 主组件文件
├── helper/
│   └── index.tsx          # 逻辑处理文件
└── README.md              # 使用文档
```

## 依赖说明

- `vue`: Vue3 框架
- `@element-plus/icons-vue`: Element Plus 图标
- `element-plus`: ElInput、ElButton、ElDropdown、ElCheckbox 等组件

## 注意事项

1. **数据格式**: 确保传入的历史数据包含必要的字段（id、name、created_at）
2. **时间戳**: created_at 应为Unix时间戳（秒）
3. **事件处理**: 父组件需要正确处理所有事件，特别是selectHistory事件
4. **样式隔离**: 组件使用scoped样式，不会影响外部样式
5. **性能优化**: 大量历史数据时建议实现虚拟滚动或分页加载

## 更新历史

- **v1.0.0**: 初始版本，从 AIChat 组件中提取封装
- 支持完整的历史对话管理功能
- 使用组合式API和TypeScript
- 完整的样式和交互效果
