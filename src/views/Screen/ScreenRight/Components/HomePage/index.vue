<template>
  <div>
    <PlanExecute></PlanExecute>
    <ResourceUtilization></ResourceUtilization>
  </div>
</template>
<script setup>
  import { reactive, ref } from 'vue'

  import PlanExecute from './PlanExecute/index.vue'
  import ResourceUtilization from './ResourceUtilization/index.vue'
</script>

<style scoped lang="scss"></style>
