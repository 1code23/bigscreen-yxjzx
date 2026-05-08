<template>
  <div class="card">
    <h3>提供者 A</h3>
    <p>注册方法：<code>math:add</code></p>
    <p class="desc">功能：返回两个数的和</p>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useBus } from '../../index'

const { registerMethod } = useBus('provider-A')

onMounted(() => {
  registerMethod('math:add', (...args: unknown[]) => {
    const [a, b] = args as [number, number]
    return (Number(a) || 0) + (Number(b) || 0)
  })
})
</script>

<style scoped>
.card { background: #fff; padding: 16px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); color: #1f2937; }
.desc { color: #374151; font-size: 13px; }
</style>


