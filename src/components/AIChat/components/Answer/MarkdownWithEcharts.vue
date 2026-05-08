<template>
  <div class="markdown-with-echarts">
    <!-- 渲染处理后的 markdown 内容 -->
    <div v-for="(block, index) in contentBlocks" :key="index">
      <!-- 如果是 echarts 块，渲染图表 -->
      <div v-if="block.type === 'echarts'" class="echarts-container">
        <ZnChart :option="block.option" style="width: 100%; min-width: 650px; height: 400px" :key="block.id" />
      </div>
      <!-- 如果是 markdown 块，使用 XMarkdown 渲染 -->
      <XMarkdown v-else-if="block.type === 'markdown' && block.content.trim()" :markdown="block.content" class="markdown-block" />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue'
  // import VChart from 'vue-echarts'
  import { XMarkdown } from 'vue-element-plus-x'
  import { ZnChart } from 'znyg-frontend-common'

  // 导入 ECharts 核心和渲染器
  import { use } from 'echarts/core'
  import { CanvasRenderer } from 'echarts/renderers'
  import { PieChart, BarChart, LineChart, PictorialBarChart } from 'echarts/charts'
  import { TitleComponent, TooltipComponent, LegendComponent, GridComponent, DataZoomComponent, GraphicComponent } from 'echarts/components'

  // 注册必要的组件
  use([
    CanvasRenderer,
    PieChart,
    BarChart,
    LineChart,
    PictorialBarChart,
    TitleComponent,
    TooltipComponent,
    LegendComponent,
    GridComponent,
    DataZoomComponent,
    GraphicComponent
  ])

  interface Props {
    markdown: string
  }

  const props = defineProps<Props>()

  interface ContentBlock {
    type: 'markdown' | 'echarts'
    content?: string
    option?: any
    id?: string
  }

  // 解析 markdown 内容，分离 echarts 代码块和普通 markdown
  const contentBlocks = computed<ContentBlock[]>(() => {
    if (!props.markdown) return []

    const blocks: ContentBlock[] = []
    let content = props.markdown
    let lastIndex = 0

    // 使用正则表达式查找所有 echarts 代码块
    const echartsRegex = /```echarts\s*([\s\S]*?)```/g
    let match

    while ((match = echartsRegex.exec(content)) !== null) {
      // 添加 echarts 代码块之前的 markdown 内容
      const beforeContent = content.slice(lastIndex, match.index).trim()
      if (beforeContent) {
        blocks.push({
          type: 'markdown',
          content: beforeContent
        })
      }

      // 解析并添加 echarts 块
      try {
        const chartDataStr = match[1].trim()

        // 尝试多种解析方案
        let chartOption = null

        // 方案1: 直接解析
        try {
          chartOption = JSON.parse(chartDataStr)
        } catch (directError) {
          console.warn('直接JSON解析失败，尝试兼容性处理:', directError)

          // 方案2: 处理常见的格式问题
          let cleanedStr = chartDataStr

          // 先保护SVG路径字符串（包含可能的双斜杠）
          const svgPathPlaceholders: string[] = []
          cleanedStr = cleanedStr.replace(/(["']path:\/\/[^"']*["'])/g, (match) => {
            const placeholder = `___SVG_PATH_${svgPathPlaceholders.length}___`
            svgPathPlaceholders.push(match)
            return placeholder
          })

          cleanedStr = cleanedStr
            // 移除注释 (// 和 /* */)
            .replace(/\/\/.*$/gm, '')
            .replace(/\/\*[\s\S]*?\*\//g, '')
            // 处理尾随逗号
            .replace(/,(\s*[}\]])/g, '$1')

          // 恢复SVG路径
          svgPathPlaceholders.forEach((path, index) => {
            cleanedStr = cleanedStr.replace(`___SVG_PATH_${index}___`, path)
          })

          // 检查是否包含函数，如果有就直接跳到 Function 方案
          const hasFunctions = /function\s*\(/.test(cleanedStr) || /=>\s*/.test(cleanedStr)

          if (!hasFunctions) {
            // 如果没有函数，继续JSON清理
            cleanedStr = cleanedStr
              // 处理单引号转双引号（SVG路径已经被保护了）
              .replace(/'/g, '"')
              // 处理属性名没有引号的情况
              .replace(/([{,]\s*)([a-zA-Z_$][a-zA-Z0-9_$]*)\s*:/g, '$1"$2":')

            try {
              chartOption = JSON.parse(cleanedStr)
            } catch (cleanError) {
              console.warn('清理后JSON解析失败，尝试eval方案:', cleanError)
            }
          } else {
            console.warn('检测到函数，直接使用eval方案')
          }

          if (!chartOption) {
            // 方案3: 使用 Function 构造器（相对安全的 eval）
            try {
              // 为了安全，只允许特定的全局变量和函数
              const allowedGlobals = {
                Math,
                Date,
                Array,
                Object,
                String,
                Number,
                Boolean,
                console: {
                  log: console.log,
                  warn: console.warn,
                  error: console.error
                }
              }

              // 创建一个安全的执行环境
              const funcStr = `
              with (allowedGlobals) {
                return (${cleanedStr || chartDataStr})
              }
            `
              chartOption = new Function('allowedGlobals', funcStr)(allowedGlobals)
            } catch (evalError) {
              console.error('Function构造器解析失败:', evalError)
              throw new Error(`所有解析方案都失败: ${evalError.message}`)
            }
          }
        }

        // 验证解析结果
        if (!chartOption || typeof chartOption !== 'object') {
          throw new Error('解析结果不是有效的对象')
        }

        blocks.push({
          type: 'echarts',
          option: chartOption,
          id: `chart-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        })
      } catch (error) {
        console.error('ECharts JSON 解析失败:', error)
        // 如果解析失败，作为普通代码块处理
        blocks.push({
          type: 'markdown',
          content: `\`\`\`json\n// ECharts 数据解析失败: ${error}\n${match[1]}\n\`\`\``
        })
      }

      lastIndex = match.index + match[0].length
    }

    // 添加剩余的 markdown 内容
    const remainingContent = content.slice(lastIndex).trim()
    if (remainingContent) {
      blocks.push({
        type: 'markdown',
        content: remainingContent
      })
    }

    return blocks
  })
</script>

<style scoped>
  .markdown-with-echarts {
    line-height: 1.6;
  }
  .echarts-container {
    display: flex;
    justify-content: center;
    width: 100%;
    margin: 16px 0;
    overflow: hidden;
    background: #ffffff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 10%);
  }
  .markdown-block {
    overflow: hidden;
    border-radius: 8px;
  }

  /* 确保 XMarkdown 内部段落样式正确 */
  :deep(.elx-xmarkdown-container p) {
    margin: 8px 0;
  }
  :deep(.elx-xmarkdown-container) {
    line-height: 1.6;
  }
</style>
