<template>
  <div v-if="selectedFiles.length > 0" class="selected-files-wrapper">
    <!-- 收起状态：右侧简洁提示 -->
    <Transition name="collapse-indicator">
      <div v-if="!isExpanded" class="collapsed-indicator" @click="toggleExpanded">
        <div class="indicator-content">
          <el-icon class="file-icon"><Document /></el-icon>
          <span class="file-count">{{ selectedFiles.length }}</span>
          <el-icon class="expand-arrow"><ArrowDown /></el-icon>
        </div>
        <div class="expand-tooltip">点击展开文件列表</div>
      </div>
    </Transition>

    <!-- 展开状态：完整文件列表 -->
    <Transition name="expand">
      <div v-if="isExpanded" class="files-expanded">
        <div class="files-container">
          <!-- 文件列表 -->
          <div class="files-list">
            <div v-for="(file, index) in selectedFiles" :key="file.id" class="file-card">
              <div class="file-icon">
                <div v-if="getFileExtension(file.name)" class="file-type-icon" :class="getFileTypeClass(file.name)">
                  {{ getFileExtension(file.name) }}
                </div>
                <el-icon v-else size="16px"><Document /></el-icon>
              </div>
              <div class="file-info" @click="handleFileClick(file)">
                <div class="file-name" :title="file.name">{{ file.name }}</div>
              </div>
              <el-icon class="remove-btn" size="14px" @click="handleRemove(index)">
                <Close />
              </el-icon>
            </div>
          </div>

          <!-- 右侧操作区域 -->
          <div class="actions-sidebar">
            <!-- <div class="files-count">{{ selectedFiles.length }}个文件</div> -->
            <div class="action-buttons">
              <el-button type="text" size="small" @click="handleClearAll" class="clear-all-btn" title="清空全部">
                <el-icon><Delete /></el-icon>
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
  import { ref, readonly } from 'vue'
  import { Document, Close, ArrowDown, Delete } from '@element-plus/icons-vue'

  const props = defineProps<{
    selectedFiles: Array<{ id: string; name: string; url?: string }>
  }>()

  const emits = defineEmits<{
    remove: [index: number]
    'clear-all': []
  }>()

  // 展开收起状态，默认展开
  const isExpanded = ref(true)

  // 切换展开收起状态
  const toggleExpanded = () => {
    isExpanded.value = !isExpanded.value
  }

  // 删除单个文件
  const handleRemove = (index: number) => {
    emits('remove', index)
  }

  // 清空所有文件
  const handleClearAll = () => {
    emits('clear-all')
  }

  // 点击文件打开链接
  const handleFileClick = (file: { id: string; name: string; url?: string }) => {
    if (file.url) {
      window.open(file.url, '_blank')
    }
  }

  // 获取文件扩展名（用于显示）
  const getFileExtension = (fileName: string): string => {
    const supportedExtensions = ['.pdf', '.docx', '.xlsx']
    const lowerFileName = fileName.toLowerCase()

    for (const ext of supportedExtensions) {
      if (lowerFileName.endsWith(ext)) {
        return ext.substring(1).toUpperCase() // 去掉点号并转大写
      }
    }

    return '' // 不支持的扩展名返回空字符串，使用默认图标
  }

  // 获取文件类型样式类名
  const getFileTypeClass = (fileName: string): string => {
    const lowerFileName = fileName.toLowerCase()

    if (lowerFileName.endsWith('.pdf')) return 'pdf-file'
    if (lowerFileName.endsWith('.docx')) return 'docx-file'
    if (lowerFileName.endsWith('.xlsx')) return 'xlsx-file'

    return 'default-file'
  }

  // 暴露方法给父组件
  defineExpose({
    collapse: () => {
      isExpanded.value = false
    },
    expand: () => {
      isExpanded.value = true
    },
    toggle: toggleExpanded,
    isExpanded: readonly(isExpanded)
  })
</script>

<style scoped>
  .selected-files-wrapper {
    position: relative;
  }
  .collapsed-indicator {
    position: absolute;
    top: 0;
    right: -90px;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 70px;
    height: 70px;
    cursor: pointer;
    background: rgb(255 255 255 / 15%);
    backdrop-filter: blur(12px);
    border: 1px solid rgb(255 255 255 / 30%);
    border-radius: 16px;
    box-shadow: 0 4px 16px rgb(0 0 0 / 10%);
    transition: all 0.3s ease;
  }
  .collapsed-indicator:hover {
    background: rgb(255 255 255 / 25%);
    border-color: rgb(255 255 255 / 40%);
    box-shadow: 0 6px 20px rgb(0 0 0 / 15%);
    transform: scale(1.05);
  }
  .indicator-content {
    display: flex;
    flex-direction: column;
    gap: 1px;
    align-items: center;
  }
  .indicator-content .file-icon {
    font-size: 18px;
    color: #333333;
  }
  .file-count {
    font-size: 12px;
    font-weight: 600;
    line-height: 1;
    color: #333333;
  }
  .expand-arrow {
    font-size: 12px;
    color: #333333;
    opacity: 0.7;
  }
  .expand-tooltip {
    position: absolute;
    top: -40px;
    left: 50%;
    padding: 6px 10px;
    font-size: 12px;
    color: white;
    white-space: nowrap;
    pointer-events: none;
    background: rgb(0 0 0 / 80%);
    backdrop-filter: blur(10px);
    border-radius: 6px;
    box-shadow: 0 4px 12px rgb(0 0 0 / 20%);
    opacity: 0;
    transition: all 0.3s ease;
    transform: translateX(-50%);
  }
  .expand-tooltip::after {
    position: absolute;
    top: 100%;
    left: 50%;
    content: '';
    border: 5px solid transparent;
    border-top-color: rgb(0 0 0 / 80%);
    transform: translateX(-50%);
  }
  .collapsed-indicator:hover .expand-tooltip {
    top: -45px;
    opacity: 1;
  }

  /* 展开状态：完整文件列表 */
  .files-expanded {
    padding: 12px 16px;
    margin-bottom: 0;
    background: rgb(255 255 255 / 15%);
    backdrop-filter: blur(12px);
    border: 1px solid rgb(255 255 255 / 30%);
    border-radius: 16px;
    box-shadow: 0 4px 16px rgb(0 0 0 / 10%);
  }
  .files-container {
    display: flex;
    gap: 12px;
    align-items: flex-start;
  }

  /* 右侧操作区域 */
  .actions-sidebar {
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: center;
    min-width: 60px;
    padding: 4px;
  }
  .files-count {
    font-size: 12px;
    font-weight: 500;
    color: #666666;
    text-align: center;
    white-space: nowrap;
  }
  .action-buttons {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .clear-all-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 28px;
    min-height: 28px;
    padding: 6px;
    font-size: 12px;
    color: #ff4757;
    background: rgb(255 71 87 / 10%);
    border: 1px solid rgb(255 71 87 / 20%);
    border-radius: 6px;
    transition: all 0.2s ease;
  }
  .clear-all-btn:hover {
    color: #ff3742;
    background: rgb(255 71 87 / 20%);
    border-color: rgb(255 71 87 / 30%);
    transform: translateY(-1px);
  }
  .collapse-btn {
    display: flex;
    gap: 4px;
    align-items: center;
    padding: 6px 12px;
    font-size: 14px;
    color: #0e1df0;
    background: rgb(14 29 240 / 10%);
    border: 1px solid rgb(14 29 240 / 20%);
    border-radius: 8px;
    transition: all 0.2s ease;
  }
  .collapse-btn:hover {
    color: #0c1bd9;
    background: rgb(14 29 240 / 20%);
    border-color: rgb(14 29 240 / 30%);
    transform: translateY(-1px);
  }
  .files-list {
    display: flex;
    flex: 1;
    flex-wrap: wrap;
    gap: 8px;
    max-height: 120px;
    overflow-y: auto;
  }
  .file-card {
    display: flex;
    gap: 10px;
    align-items: center;
    width:240px;
    max-width: 220px;
    padding: 10px 14px;
    background: rgb(255 255 255 / 95%);
    border: 1px solid rgb(0 0 0 / 8%);
    border-radius: 10px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 6%);
    transition: all 0.3s ease;
  }
  .file-card:hover {
    background: rgb(255 255 255 / 100%);
    box-shadow: 0 2px 8px rgb(0 0 0 / 10%);
  }
  .file-card .file-icon {
    flex-shrink: 0;
    color: #409eff;
  }
  .file-type-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 20px;
    font-size: 10px;
    font-weight: bold;
    color: white;
    text-shadow: 0 1px 2px rgb(0 0 0 / 20%);
    border-radius: 4px;
    transition: all 0.2s;
  }

  /* PDF文件样式 */
  .pdf-file {
    background: linear-gradient(135deg, #ff4757, #ff3742);
    box-shadow: 0 2px 4px rgb(255 71 87 / 30%);
  }
  .pdf-file:hover {
    background: linear-gradient(135deg, #ff3742, #ff2f3a);
    transform: scale(1.05);
  }

  /* DOCX文件样式 */
  .docx-file {
    background: linear-gradient(135deg, #2e86de, #54a0ff);
    box-shadow: 0 2px 4px rgb(46 134 222 / 30%);
  }
  .docx-file:hover {
    background: linear-gradient(135deg, #54a0ff, #74b9ff);
    transform: scale(1.05);
  }

  /* XLSX文件样式 */
  .xlsx-file {
    background: linear-gradient(135deg, #20bf6b, #26d0ce);
    box-shadow: 0 2px 4px rgb(32 191 107 / 30%);
  }
  .xlsx-file:hover {
    background: linear-gradient(135deg, #26d0ce, #45aaf2);
    transform: scale(1.05);
  }
  .file-info {
    flex: 1;
    min-width: 0;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .file-info:hover {
    opacity: 0.8;
  }
  .file-name {
    overflow: hidden;
    font-size: 14px;
    font-weight: 500;
    color: #333333;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .remove-btn {
    flex-shrink: 0;
    color: #999999;
    cursor: pointer;
    transition: color 0.2s ease;
  }
  .remove-btn:hover {
    color: #ff4757;
  }

  /* 展开状态动画 */
  .expand-enter-active {
    overflow: hidden;
    transition: all 0.4s ease-out;
  }
  .expand-leave-active {
    overflow: hidden;
    transition: all 0.3s ease-in;
  }
  .expand-enter-from {
    max-height: 0;
    opacity: 0;
    transform: translateY(-10px);
  }
  .expand-leave-to {
    max-height: 0;
    opacity: 0;
    transform: translateY(-10px);
  }
  .expand-enter-to,
  .expand-leave-from {
    max-height: 300px;
    opacity: 1;
    transform: translateY(0);
  }

  /* 收起指示器动画 */
  .collapse-indicator-enter-active {
    transition: all 0.3s ease-out;
    transition-delay: 0.3s;
  }
  .collapse-indicator-leave-active {
    transition: all 0.2s ease-in;
  }
  .collapse-indicator-enter-from {
    opacity: 0;
    transform: translateX(-30px) scale(0.5);
  }
  .collapse-indicator-leave-to {
    opacity: 0;
    transform: translateX(-30px) scale(0.5);
  }
  .collapse-indicator-enter-to,
  .collapse-indicator-leave-from {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
</style>
