<template>
  <div class="card">
    <h3>调用者 B</h3>
    <div class="row">
      <input v-model.number="a" type="number" placeholder="a" />
      <span>+</span>
      <input v-model.number="b" type="number" placeholder="b" />
      <button @click="doAdd" class="btn">调用 math:add</button>
    </div>
    <p class="result">和：{{ addResultText }}</p>
    <hr />
    <div class="row">
      <input v-model.number="step" type="number" placeholder="step" />
      <button @click="incCounter" class="btn">调用 counter:increment</button>
    </div>
    <p class="result">计数器返回：{{ incResultText }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useBus } from '../../index'

const { callMethod } = useBus('caller-B')

const a = ref(1)
const b = ref(2)
const step = ref(1)
const addResultText = ref('')
const incResultText = ref('')

async function doAdd() {
  const result = await callMethod<number>('math:add', a.value, b.value)
  addResultText.value = result === null ? '提供者不存在' : String(result)
}

async function incCounter() {
  const result = await callMethod<number>('counter:increment', step.value)
  incResultText.value = result === null ? '提供者不存在' : String(result)
}
</script>

<style scoped>
.card { background: #fff; padding: 16px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); color: #1f2937; }
.row { display: flex; align-items: center; gap: 8px; }
input { width: 100px; padding: 6px 8px; border: 1px solid #ddd; border-radius: 6px; color: #111827; }
.btn { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #fff; border: none; border-radius: 6px; padding: 6px 10px; cursor: pointer; }
.result { margin-top: 8px; color: #111827; }
hr { border: none; border-top: 1px solid #e5e7eb; margin: 12px 0; }
</style>


