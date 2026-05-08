/**
 * 自动滚动指令
 * 根据容器高度自动滚动到底部，当用户手动滚动时以用户滚动为准
 *
 * 使用方式：
 * v-auto-scroll
 * v-auto-scroll="{ delay: 100, smooth: true }"
 */

// 创建自动滚动功能的函数
function createAutoScroll(el, binding) {
  const options = {
    delay: binding.value?.delay || 100,
    smooth: binding.value?.smooth !== false,
    threshold: binding.value?.threshold || 50, // 距离底部多少像素时触发自动滚动
    ...binding.value
  }

  let isUserScrolling = false
  let userScrollTimeout = null
  let autoScrollTimeout = null

  // 自动滚动到底部
  const scrollToBottom = () => {
    if (isUserScrolling) return

    const scrollTop = el.scrollHeight - el.clientHeight
    if (el.scrollTop < scrollTop - options.threshold) {
      el.scrollTo({
        top: scrollTop,
        behavior: options.smooth ? 'smooth' : 'auto'
      })
    }
  }

  // 检测用户滚动
  const handleUserScroll = () => {
    isUserScrolling = true

    // 清除之前的定时器
    if (userScrollTimeout) {
      clearTimeout(userScrollTimeout)
    }

    // 设置用户滚动状态
    userScrollTimeout = setTimeout(() => {
      isUserScrolling = false
    }, 150) // 150ms 后恢复自动滚动
  }

  // 监听滚动事件
  el.addEventListener('scroll', handleUserScroll, { passive: true })

  // 监听内容变化
  const observer = new MutationObserver(() => {
    // 清除之前的自动滚动定时器
    if (autoScrollTimeout) {
      clearTimeout(autoScrollTimeout)
    }

    // 延迟执行自动滚动，确保内容已渲染完成
    autoScrollTimeout = setTimeout(() => {
      scrollToBottom()
    }, options.delay)
  })

  // 开始观察内容变化
  observer.observe(el, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true
  })

  // 监听窗口大小变化
  const handleResize = () => {
    if (autoScrollTimeout) {
      clearTimeout(autoScrollTimeout)
    }

    autoScrollTimeout = setTimeout(() => {
      scrollToBottom()
    }, options.delay)
  }

  window.addEventListener('resize', handleResize, { passive: true })

  // 初始滚动到底部
  setTimeout(() => {
    scrollToBottom()
  }, options.delay)

  // 返回清理函数
  return () => {
    observer.disconnect()
    window.removeEventListener('resize', handleResize)
    el.removeEventListener('scroll', handleUserScroll)

    if (userScrollTimeout) {
      clearTimeout(userScrollTimeout)
    }
    if (autoScrollTimeout) {
      clearTimeout(autoScrollTimeout)
    }
  }
}

export default {
  mounted(el, binding) {
    // 创建自动滚动功能并存储清理函数
    el._autoScrollCleanup = createAutoScroll(el, binding)
  },

  updated(el, binding) {
    // 当指令值更新时，重新应用
    if (el._autoScrollCleanup) {
      el._autoScrollCleanup()
    }

    // 重新创建自动滚动功能
    el._autoScrollCleanup = createAutoScroll(el, binding)
  },

  unmounted(el) {
    // 清理事件监听器
    if (el._autoScrollCleanup) {
      el._autoScrollCleanup()
      delete el._autoScrollCleanup
    }
  }
}
