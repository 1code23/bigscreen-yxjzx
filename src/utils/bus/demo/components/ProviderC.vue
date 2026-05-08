<template>
  <div class="card">
    <h3>提供者 C（计数器）</h3>
    <div class="counter">
      <span>计数值：</span>
      <strong>{{ count }}</strong>
    </div>
    <div class="row">
      <button class="btn" @click="incLocal">本地 +1</button>
      <button class="btn" @click="reset">重置</button>
    </div>
    <p class="desc">对外方法：<code>counter:increment</code>（+step，默认1）</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useBus } from '../../index'

const count = ref(0)
const { registerMethod } = useBus('provider-C')

function inc(step = 1) {
  count.value += Number(step) || 1
  return count.value
}
function incLocal() { inc(1) }
function reset() { count.value = 0 }

onMounted(() => {
  registerMethod('counter:increment', (...args: unknown[]) => {
    const [step] = args as [number | undefined]
    return inc(step ?? 1)
  })
})
</script>

<style scoped>
.card { background: #fff; padding: 16px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); color: #1f2937; }
.counter { display: flex; align-items: baseline; gap: 8px; margin: 8px 0 12px; }
.row { display: flex; gap: 8px; }
.btn { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #fff; border: none; border-radius: 6px; padding: 6px 10px; cursor: pointer; }
.desc { color: #374151; font-size: 13px; margin-top: 8px; }
</style>


