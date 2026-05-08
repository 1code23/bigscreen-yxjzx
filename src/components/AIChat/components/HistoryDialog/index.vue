<template>
  <div class="history-container" :class="{ collapsed: isHistoryCollapsed }">
    <!-- 历史对话框 -->
    <div class="history-dialog" v-if="!isHistoryCollapsed">
      <!-- 头部搜索区域 -->
      <div class="history-header">
        <div class="search-container">
          <el-input v-model="searchKeyword" placeholder="搜索历史对话" clearable @input="handleSearchHistory"></el-input>
        </div>
      </div>

      <!-- 工具栏 -->
      <div class="history-toolbar">
        <div class="toolbar-title">历史对话</div>
        <div class="toolbar-actions">
          <el-icon @click="handleToolbarCommand('select')" class="cursor-pointer"><EditPen /></el-icon>
          <!-- <el-dropdown @command="handleToolbarCommand" trigger="click">
            <el-button type="text" class="toolbar-btn">
              <el-icon><MoreFilled /></el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="select">
                  <el-icon><Select /></el-icon>
                  {{ isSelectMode ? '退出选择' : '选择模式' }}
                </el-dropdown-item>
                <el-dropdown-item command="clear" class="danger-item">
                  <el-icon><Delete /></el-icon>
                  清除所有对话
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown> -->
        </div>
      </div>

      <!-- 历史对话列表 -->
      <div class="history-content">
        <div class="history-list" v-if="filteredHistoryGroups.length > 0">
          <div v-for="group in filteredHistoryGroups" :key="group.title" class="history-group">
            <div class="group-title">{{ group.title }}</div>
            <div class="group-items">
              <div v-for="item in group.items" :key="item.id" class="history-item" @click="!isSelectMode ? $emit('selectHistory', item) : null">
                <el-checkbox
                  v-if="isSelectMode"
                  :model-value="selectedHistoryItems.includes(item.id)"
                  @change="(checked) => handleHistoryItemSelect(checked as boolean, item)"
                  class="history-checkbox"
                  @click.stop />
                <div class="item-title" :class="{ 'with-checkbox': isSelectMode }">
                  {{ item.name }}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="empty-state">
          <div class="empty-icon">
            <el-icon><ChatDotRound /></el-icon>
          </div>
          <div class="empty-text">暂无历史对话</div>
        </div>
      </div>
    </div>

    <!-- 选择模式下的底部操作按钮 -->
    <div v-if="isSelectMode" class="history-actions">
      <div class="actions-content">
        <div class="select-info">
          <span>已选择</span>
          <span class="select-count">{{ selectedHistoryItems.length }}</span>
          <span>项</span>
        </div>
        <div class="actions-buttons">
          <el-button type="primary" @click="handleConfirmSelection" :disabled="selectedHistoryItems.length === 0">确定</el-button>
          <el-button @click="handleCancelSelection">取消</el-button>
        </div>
      </div>
    </div>

    <!-- 折叠按钮 -->
    <div class="collapse-toggle" @click="$emit('toggleCollapse')">
      <el-icon>
        <ArrowLeft v-if="!isHistoryCollapsed" />
        <ArrowRight v-if="isHistoryCollapsed" />
      </el-icon>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { watch } from 'vue'
  import { ElMessage } from 'element-plus/es'
  import { MoreFilled, Select, Delete, ChatDotRound, ArrowLeft, ArrowRight, EditPen } from '@element-plus/icons-vue'
  import { useHistoryDialogState, useHistoryDataProcessing, useHistorySearch, useHistoryActions } from './helper/index'

  // 组件属性
  interface Props {
    historyData?: any[]
    collapsed?: boolean
    deleteCallback?: (selectedIds: string[]) => Promise<void>
  }

  const props = withDefaults(defineProps<Props>(), {
    historyData: () => [],
    collapsed: false,
    deleteCallback: undefined
  })

  // 组件事件
  const emit = defineEmits<{
    selectHistory: [item: any]
    toggleCollapse: []
    confirmSelection: [selectedIds: string[]]
  }>()

  // 使用组合式函数
  const { isHistoryCollapsed, searchKeyword, isSelectMode, selectedHistoryItems, historyList } = useHistoryDialogState()

  // 监听外部collapsed状态变化
  watch(
    () => props.collapsed,
    (newVal) => {
      isHistoryCollapsed.value = newVal
    },
    { immediate: true }
  )

  // 监听外部历史数据变化
  watch(
    () => props.historyData,
    (newVal) => {
      historyList.value = newVal
    },
    { immediate: true, deep: true }
  )

  const { processConversationData, historyGroups } = useHistoryDataProcessing(historyList)
  const { filteredHistoryGroups } = useHistorySearch(historyGroups, searchKeyword)
  const {
    toggleHistoryCollapse,
    handleSearchHistory,
    handleToolbarCommand,
    handleHistoryItemSelect,
    handleConfirmSelection: originalHandleConfirmSelection,
    handleCancelSelection
  } = useHistoryActions(isHistoryCollapsed, isSelectMode, selectedHistoryItems, searchKeyword, props.deleteCallback)

  // 重写确认选择方法，直接执行删除操作
  const handleConfirmSelection = async () => {
    if (selectedHistoryItems.value.length === 0) {
      return
    }

    // 显示加载状态
    const loadingMessage = ElMessage({
      message: '正在删除历史对话...',
      type: 'info',
      duration: 0, // 不自动关闭
      showClose: false
    })

    try {
      // 发射确认选择事件
      emit('confirmSelection', selectedHistoryItems.value)

      // 调用原始的确认选择方法（包含实际删除逻辑）
      await originalHandleConfirmSelection()

      // 关闭加载消息
      loadingMessage.close()

    } catch (error) {
      // 关闭加载消息
      loadingMessage.close()

      // 显示错误消息
      ElMessage.error('删除历史对话失败，请重试')
      console.error('删除历史对话失败:', error)
    }
  }

  // 暴露方法给父组件
  defineExpose({
    processConversationData,
    toggleHistoryCollapse
  })
</script>

<style scoped lang="scss">
  /* 历史对话框样式 */
  .history-container {
    position: relative;
    width: 434px;
    height: 900px;
    margin-top: 20px;
    background: #f6faff;
    border-radius: 20px;
    transition: all 0.3s ease;
 
    &.collapsed {
      width: 0 !important;
      height: 0 !important;
      padding: 0 !important;
      margin: 0 !important;
      overflow: visible;
      background: transparent !important;
      border: none !important;
    }

    .history-dialog {
      display: flex;
      flex-direction: column;
      height: 100%;
      padding: 20px;
      overflow: hidden;

      .history-header {
        display: flex;
        gap: 12px;
        align-items: center;
        margin-bottom: 20px;
      }

      .search-container {
        display: flex;
        flex: 1;
        gap: 8px;
        align-items: center;
      }

      .history-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 4px;
        margin-bottom: 16px;
        border-bottom: 1px solid rgb(0 0 0 / 8%);
      }

      .toolbar-title {
        font-size: 18px;
        font-weight: 600;
        color: #333333;
      }

      .toolbar-actions {
        display: flex;
        align-items: center;
      }

      .toolbar-btn {
        padding: 8px;
        color: #666666;
        border: none;
        &:hover {
          color: #409eff;
          background-color: rgb(64 158 255 / 10%);
        }
      }
    }
  }

  /* 历史对话内容样式 */
  .history-content {
    flex: 1;
    padding-right: 8px;
    padding-bottom: 100px; /* 为底部操作按钮留出空间 */
    overflow-y: auto;

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: rgb(0 0 0 / 5%);
      border-radius: 3px;
    }

    &::-webkit-scrollbar-thumb {
      background: rgb(0 0 0 / 20%);
      border-radius: 3px;
      &:hover {
        background: rgb(0 0 0 / 30%);
      }
    }

    .history-group {
      margin-bottom: 24px;
    }

    .group-title {
      padding-left: 4px;
      margin-bottom: 12px;
      font-size: 16px;
      font-weight: 600;
      color: #333333;
    }

    .group-items {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .history-item {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      padding: 14px 16px;
      cursor: pointer;
      background: rgb(255 255 255 / 60%);
      border: 1px solid rgb(0 0 0 / 5%);
      border-radius: 10px;
      transition: all 0.3s ease;

      &:hover {
        background: rgb(255 255 255 / 90%);
        border-color: rgb(64 158 255 / 30%);
        box-shadow: 0 4px 12px rgb(0 0 0 / 10%);
        transform: translateY(-1px);
      }
    }

    .history-checkbox {
      flex-shrink: 0;
      margin-top: 2px;
    }

    .item-title {
      display: -webkit-box;
      flex: 1;
      overflow: hidden;
      font-size: 22px;
      font-weight: 500;
      line-height: 1.5;
      color: #333333;
      text-overflow: ellipsis;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;

      &.with-checkbox {
        flex: 1;
        min-width: 0;
      }
    }
  }

  /* 空状态样式 */
  .empty-state {
    display: flex;
    flex-direction: column;
    gap: 16px;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: #999999;

    .empty-icon {
      font-size: 48px;
      opacity: 0.5;
    }

    .empty-text {
      font-size: 16px;
    }
  }

  /* 底部操作按钮样式 */
  .history-actions {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 16px 20px;
    background: linear-gradient(to top, #f6faff 0%, rgb(246 250 255 / 95%) 50%, transparent 100%);
    border-radius: 0 0 20px 20px;

    .actions-content {
      display: flex;
      gap: 16px;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      background: rgb(255 255 255 / 80%);
      border: 1px solid rgb(0 0 0 / 8%);
      border-radius: 12px;
      backdrop-filter: blur(8px);
    }

    .select-info {
      display: flex;
      gap: 4px;
      align-items: center;
      font-size: 14px;
      color: #666666;

      .select-count {
        padding: 2px 8px;
        font-weight: 600;
        color: #409eff;
        background: rgb(64 158 255 / 10%);
        border-radius: 4px;
      }
    }

    .actions-buttons {
      display: flex;
      gap: 8px;
    }
  }

  /* 折叠按钮样式 */
  .collapse-toggle {
    position: absolute;
    top: 50%;
    right: -20px;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    cursor: pointer;
    background: #f6faff;
    border: 1px solid rgb(0 0 0 / 10%);
    border-radius: 50%;
    box-shadow: 0 2px 8px rgb(0 0 0 / 10%);
    transform: translateY(-50%);
    transition: all 0.3s ease;

    &:hover {
      background: #ffffff;
      border-color: #409eff;
      box-shadow: 0 4px 12px rgb(0 0 0 / 15%);
      transform: translateY(-50%) scale(1.1);
    }

    .el-icon {
      font-size: 16px;
      color: #666666;
    }

    &:hover .el-icon {
      color: #409eff;
    }
  }

  /* 当折叠时的特殊样式 */
  .history-container.collapsed .collapse-toggle {
    right: -20px;
    background: #409eff;
    border-color: #409eff;

    .el-icon {
      color: #ffffff;
    }

    &:hover {
      background: #337ecc;
      border-color: #337ecc;
    }
  }
</style>
