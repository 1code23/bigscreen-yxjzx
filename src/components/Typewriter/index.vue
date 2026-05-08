<template>
  <div class="typewriter-container">
    <span class="typewriter-text">{{ displayText }}</span>
    <span class="cursor" v-if="isTyping">|</span>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'

interface Props {
  content: string
  typing?: {
    step?: number
    interval?: number
  }
}

const props = withDefaults(defineProps<Props>(), {
  content: '',
  typing: () => ({
    step: 1,
    interval: 120
  })
})

const displayText = ref('')
const isTyping = ref(false)
let typingTimer: ReturnType<typeof setTimeout> | null = null

const startTyping = () => {
  if (typingTimer) {
    clearTimeout(typingTimer)
  }

  displayText.value = ''
  isTyping.value = true

  const text = props.content
  const interval = props.typing?.interval || 120
  const step = props.typing?.step || 1

  let currentIndex = 0

  const typeNext = () => {
    if (currentIndex < text.length) {
      displayText.value += text.slice(currentIndex, currentIndex + step)
      currentIndex += step
      typingTimer = setTimeout(typeNext, interval)
    } else {
      isTyping.value = false
    }
  }

  typeNext()
}

watch(() => props.content, () => {
  startTyping()
}, { immediate: true })

onMounted(() => {
  startTyping()
})

onUnmounted(() => {
  if (typingTimer) {
    clearTimeout(typingTimer)
  }
})
</script>

<style scoped>
.typewriter-container {
  display: inline;
}

.typewriter-text {
  color: inherit;
}

.cursor {
  animation: blink 1s infinite;
  color: inherit;
}

@keyframes blink {
  0%, 50% {
    opacity: 1;
  }
  51%, 100% {
    opacity: 0;
  }
}
</style>
