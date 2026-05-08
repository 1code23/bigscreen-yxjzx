import { computed, ref, type Ref } from 'vue'

// 历史对话框状态管理
export const useHistoryDialogState = () => {
  // 基础状态
  const isHistoryCollapsed = ref(true) // 历史对话框是否折叠
  const searchKeyword = ref('') // 搜索关键词
  const isSelectMode = ref(false) // 是否处于选择模式
  const selectedHistoryItems = ref<string[]>([]) // 选中的历史对话项ID数组
  const historyList = ref<any[]>([]) // 历史对话列表

  return {
    isHistoryCollapsed,
    searchKeyword,
    isSelectMode,
    selectedHistoryItems,
    historyList
  }
}

// 历史对话数据处理
export const useHistoryDataProcessing = (historyList: Ref<any[]>) => {
  // 处理对话数据的函数
  const processConversationData = (response: any) => {
    if (response && response.data) {
      // 将API返回的数据转换为组件需要的格式
      const processedData = response.data.map((item: any) => ({
        id: item.id,
        name: item.name,
        title: item.name, // 为了兼容现有的显示逻辑
        introduction: item.introduction,
        created_at: item.created_at,
        updated_at: item.updated_at,
        status: item.status,
        inputs: item.inputs
      }))

      // 按创建时间降序排序（最新的在前面）
      processedData.sort((a: any, b: any) => b.created_at - a.created_at)

      historyList.value = processedData
    }
  }

  // 历史对话分组计算属性
  const historyGroups = computed(() => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)

    const groups = [
      { title: '今天', items: [] as any[] },
      { title: '最近7天', items: [] as any[] },
      { title: '更早', items: [] as any[] }
    ]

    historyList.value.forEach((item) => {
      // 将时间戳转换为Date对象
      const itemDate = new Date(item.created_at * 1000)
      const itemDateOnly = new Date(itemDate.getFullYear(), itemDate.getMonth(), itemDate.getDate())

      if (itemDateOnly.getTime() >= today.getTime()) {
        groups[0].items.push(item)
      } else if (itemDateOnly.getTime() >= sevenDaysAgo.getTime()) {
        groups[1].items.push(item)
      } else {
        groups[2].items.push(item)
      }
    })

    // 只返回有内容的分组
    return groups.filter((group) => group.items.length > 0)
  })

  return {
    processConversationData,
    historyGroups
  }
}

// 历史对话搜索和过滤
export const useHistorySearch = (historyGroups: any, searchKeyword: Ref<string>) => {
  // 过滤后的历史对话分组
  const filteredHistoryGroups = computed(() => {
    if (!searchKeyword.value.trim()) {
      return historyGroups.value
    }

    const keyword = searchKeyword.value.toLowerCase()
    return historyGroups.value
      .map((group: any) => ({
        ...group,
        items: group.items.filter(
          (item: any) => 
            item.name.toLowerCase().includes(keyword) || 
            (item.introduction && item.introduction.toLowerCase().includes(keyword))
        )
      }))
      .filter((group: any) => group.items.length > 0)
  })

  return {
    filteredHistoryGroups
  }
}

// 历史对话操作
export const useHistoryActions = (
  isHistoryCollapsed: Ref<boolean>,
  isSelectMode: Ref<boolean>,
  selectedHistoryItems: Ref<string[]>,
  searchKeyword: Ref<string>,
  deleteCallback?: (selectedIds: string[]) => Promise<void>
) => {
  // 切换折叠状态
  const toggleHistoryCollapse = () => {
    isHistoryCollapsed.value = !isHistoryCollapsed.value
  }

  // 搜索历史对话
  const handleSearchHistory = () => {
    // 搜索逻辑已在计算属性中处理
    console.log('搜索历史对话:', searchKeyword.value)
  }

  // 工具栏操作处理
  const handleToolbarCommand = (command: string) => {
    if (command === 'select') {
      isSelectMode.value = !isSelectMode.value
      if (!isSelectMode.value) {
        selectedHistoryItems.value = []
      }
    } else if (command === 'clear') {
      // 清除所有对话的逻辑（已注释）
      console.log('清除所有对话')
    }
  }

  // 历史对话项选择处理
  const handleHistoryItemSelect = (checked: boolean, item: any) => {
    if (checked) {
      if (!selectedHistoryItems.value.includes(item.id)) {
        selectedHistoryItems.value.push(item.id)
      }
    } else {
      const index = selectedHistoryItems.value.indexOf(item.id)
      if (index > -1) {
        selectedHistoryItems.value.splice(index, 1)
      }
    }
  }

  // 确认选择（删除操作）
  const handleConfirmSelection = async () => {
    if (selectedHistoryItems.value.length === 0) {
      return
    }

    // 如果提供了删除回调，则调用它
    if (deleteCallback) {
      try {
        await deleteCallback(selectedHistoryItems.value)
        // 删除成功后清空选择状态
        isSelectMode.value = false
        selectedHistoryItems.value = []
      } catch (error) {
        console.error('删除操作失败:', error)
        // 删除失败时不清空选择状态，让用户可以重试
      }
    } else {
      // 如果没有提供删除回调，只是清空选择状态
      console.log('确认选择的历史对话:', selectedHistoryItems.value)
      isSelectMode.value = false
      selectedHistoryItems.value = []
    }
  }

  // 取消选择
  const handleCancelSelection = () => {
    isSelectMode.value = false
    selectedHistoryItems.value = []
  }

  return {
    toggleHistoryCollapse,
    handleSearchHistory,
    handleToolbarCommand,
    handleHistoryItemSelect,
    handleConfirmSelection,
    handleCancelSelection
  }
}
