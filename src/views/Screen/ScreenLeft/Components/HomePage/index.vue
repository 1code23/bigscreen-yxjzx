<template>
  <div>
    <DiseaseState></DiseaseState>
    <InspectionTask></InspectionTask>
  </div>
</template>
<script setup>
  import { reactive, ref } from 'vue'

  import DiseaseState from './DiseaseState/index.vue'
  import InspectionTask from './InspectionTask/index.vue'
</script>

<style scoped lang="scss"></style>
