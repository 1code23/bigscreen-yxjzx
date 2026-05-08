<template>
  <div class="simple-bus-demo">
    <h2>🧩 简易方法总线 Demo</h2>
    <div class="grid">
      <ProviderA />
      <CallerB />
      <ProviderC v-if="showProviderC" />
    </div>

    <el-button @click="handleShowProviderC" type="primary">显示隐藏提供者C</el-button>

  </div>
</template>

<script setup lang="ts">
import ProviderA from './components/ProviderA.vue'
import CallerB from './components/CallerB.vue'
import ProviderC from './components/ProviderC.vue'
import { ref } from 'vue'
const showProviderC = ref(true)
const handleShowProviderC = () => {
  showProviderC.value = !showProviderC.value
}
</script>

<style scoped>
.simple-bus-demo { padding: 24px; color: #1f2937; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 16px; }
.card { background: #fff; padding: 16px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); color: #1f2937; }
.row { display: flex; align-items: center; gap: 8px; }
input { width: 100px; padding: 6px 8px; border: 1px solid #ddd; border-radius: 6px; color: #111827; }
.btn { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #fff; border: none; border-radius: 6px; padding: 8px 12px; cursor: pointer; }
.result { margin-top: 8px; color: #111827; }
</style>


