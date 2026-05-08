<template>
	<div class="ai-message">
		<div class="message-content">
			<!-- 思考过程显示 -->
			<div v-if="thinking.content" class="thinking-section">
				<details :open="thinking.showOpen">
					<summary class="thinking-summary">
						<!-- <span class="thinking-icon">🤔</span> -->
						<span>思考过程</span>
					</summary>
					<div class="thinking-content" v-html="thinking.renderedContent"></div>
					<!-- <XMarkdown :markdown="thinking.renderedContent" v-if="thinking.renderedContent" class="markdown-block" /> -->
				</details>
			</div>

			<!-- 主要回复内容 -->
			<div v-if="markdownContent" class="main-content">
				<!-- 使用新的 MarkdownWithEcharts 组件来渲染包含 echarts 的 markdown -->
				<MarkdownWithEcharts :markdown="markdownContent" class="markdown-block" />
			</div>
			<!-- 无 markdown -->
			<div v-else="parsedContent.text" class="markdown-block">
				<div v-html="parsedContent.text"></div>
			</div>



			<!-- 时间戳 -->
			<div v-if="timestamp" class="message-time">
				{{ new Date(timestamp).toLocaleTimeString() }}
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { XMarkdown } from 'vue-element-plus-x'
import MarkdownWithEcharts from './MarkdownWithEcharts.vue'


// import 'highlight.js/styles/atom-one-dark.css' // Atom One Dark 风格
// import 'highlight.js/styles/github.css'   // GitHub 风格
// import markdownit from 'markdown-it'
// import hljs from 'highlight.js' // https://highlightjs.org
// Actual default values
// const md = markdownit({
//   highlight: function (str, lang) {
//     if (lang && hljs.getLanguage(lang)) {
//       try {
//         return '<pre><code class="hljs">' +
//                hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
//                '</code></pre>';
//       } catch (__) {}
//     }
//     return '<pre><code class="hljs">' + md.utils.escapeHtml(str) + '</code></pre>';
//   }
// });

interface Props {
	content?: string
	timestamp?: string
	loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
	content: '',
	timestamp: '',
	loading: false
})

const aa = {}

// 响应式数据
const thinking = ref({
	content: '',
	renderedContent: '',
	showOpen: false
})

const parsedContent = ref({
	text: '',
	renderedText: ''
})
const markdownContent = ref('')

// 解析内容的函数
const parseContent = (content: string) => {
	if (!content) {
		// 清空所有状态
		thinking.value.content = ''
		thinking.value.renderedContent = ''
		parsedContent.value.text = ''
		markdownContent.value = ''
		return
	}

	let workingContent = content

	// 重置所有状态
	thinking.value.content = ''
	thinking.value.renderedContent = ''
	parsedContent.value.text = ''
	markdownContent.value = ''

	// 1. 提取思考过程 <think>...</think>
	const thinkRegex = /<think>([\s\S]*?)<\/think>/g
	let thinkMatch = thinkRegex.exec(workingContent)
	if (thinkMatch) {
		thinking.value.content = thinkMatch[1].trim()
		thinking.value.renderedContent = thinking.value.content
		thinking.value.showOpen = false
		// 从内容中移除思考部分
		workingContent = workingContent.replace(/<think>[\s\S]*?<\/think>/g, '').trim()
	}

	// 2. 处理图片链接，将相对路径转换为绝对路径
	const processImageLinks = (content: string) => {
		// 匹配 markdown 图片语法 ![alt](path)
		return content.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (match, alt, src) => {
			// 如果是相对路径（以 /files/ 开头），则添加前缀
			if (src.startsWith('/files/')) {
				const baseUrl = (window as any).config?.difyAPIBaseUrl || ''
				const absoluteSrc = baseUrl + src
				return `![${alt}](${absoluteSrc})`
			}
			// 否则保持原样
			return match
		})
	}

	// 3. 所有剩余内容（包括普通代码块和echarts代码块）作为主要 markdown 内容
	const processedContent = processImageLinks(workingContent)
	parsedContent.value.text = processedContent
	markdownContent.value = processedContent

}

// 监听 content 变化
watch(() => props.content, (newContent) => {
	parseContent(newContent)
}, { immediate: true })

// 监听 props 变化，确保在切换对话时重置状态
watch(() => [props.content, props.timestamp], () => {
	// 内容变化时会自动重新解析
}, { deep: true })

// 初始化时解析内容
onMounted(() => {
	if (props.content) {
		console.log('Initializing content parsing:', props.content);
		parseContent(props.content)
	}
})
</script>

<style scoped>
.ai-message {
	max-width: 100%;
	/* AI字体之回答的文字 */
	font-size: 32px;
	/* AI字体之回答的文字行高 */
	line-height: 1.5;
	color: #333333;
	word-wrap: break-word;

	/* padding: 12px 16px;
  background: #f5f5f5; */
	border-radius: 18px;
}
.message-content {
	display: flex;
	flex-direction: column;

	/* gap: 12px; */
}
.thinking-section {
	margin-bottom: 8px;
}
.thinking-summary {
	display: flex;
	gap: 6px;
	align-items: center;
	padding: 8px 12px;
	font-weight: 500;
	color: #666666;
	cursor: pointer;
	user-select: none;
	background: #e8f4f8;
	border-left: 4px solid #2196f3;
	border-radius: 8px;
}
.thinking-summary:hover {
	background: #d1e9f3;
}
.thinking-icon {
	font-size: 16px;
}
.thinking-content {
	padding: 12px;
	margin-top: 8px;
	background: #f9f9f9;
	border-left: 3px solid #2196f3;
	border-radius: 6px;
}
.main-content {
	/* 主要内容样式 */
	line-height: 1.6;
}
.markdown-block {
	overflow: hidden;
	border-radius: 8px;
}
.elx-xmarkdown-container p {
	margin: 0;
}
.message-time {
	font-size: 12px;
	color: #90a4ae;
	text-align: right;
	opacity: 0.8;

	/* margin-top: 8px; */
}

/* XMarkdown 组件的样式会由组件本身处理 */
:deep(.elx-xmarkdown-provider) {
	/* 这里可以添加全局的 XMarkdown 样式 */
	p {
		margin: 0;
	}
}
</style>
