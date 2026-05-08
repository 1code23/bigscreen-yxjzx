<template>
  <div>
    {{ word }}
    <el-button @click="handleClick">暂停</el-button>
    <el-button @click="resume">恢复</el-button>
  </div>
</template>

<script setup lang="ts">
  import { useIntervalFn } from '@vueuse/core'

  const greetings = ['Hello', 'Hi', 'Yo!', 'Hey', 'Hola', 'こんにちは', 'Bonjour', 'Salut!', '你好', 'Привет']
  const word = shallowRef('Hello')

  let index = 0
  const { pause, resume } = useIntervalFn(
    () => {
      index++
      word.value = greetings[index % greetings.length]
    },
    5000,
    { immediateCallback: true }
  )
  const handleClick = () => {
    pause()
  }
</script>

<style scoped></style>
