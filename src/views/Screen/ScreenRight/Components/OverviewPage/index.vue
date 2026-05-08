<template>
  <div class="overview-page-right">
    <InspectionCoverage></InspectionCoverage>
    <!-- <AssessmentCriteria></AssessmentCriteria> -->
  </div>
</template>

<script>
  export default {
    name: ''
  }
</script>
<script setup>
  import { reactive, ref } from 'vue'

  // import AssessmentCriteria from './AssessmentCriteria/index.vue'
  import InspectionCoverage from './New/InspectionCoverage/index.vue'
</script>

<style scoped lang="scss">
  .overview-page-right {
  }
</style>
