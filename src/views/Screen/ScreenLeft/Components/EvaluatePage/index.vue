<template>
  <div>
    <PavementEvaluationCondition />
    <PavementBehavior />
  </div>
</template>

<script>
  export default {
    name: ''
  }
</script>
<script setup>
  import { reactive, ref } from 'vue'

  import PavementBehavior from './PavementBehavior/index.vue' // 路面状况
  import PavementEvaluationCondition from './PavementEvaluationCondition/index.vue' // 路面评价状况
</script>

<style scoped lang="scss"></style>
