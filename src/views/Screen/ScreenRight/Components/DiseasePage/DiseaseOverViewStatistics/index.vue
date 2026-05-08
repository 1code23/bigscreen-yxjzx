<template>
  <div class="disease-over-view">
    <XJHeaderCard
      title="病害闭环监督"
      :date="`（${lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[0]}~${
        lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[1]
      }）`"></XJHeaderCard>
    <!-- 病害修复统计 -->
    <DiseaseRepairStatistics></DiseaseRepairStatistics>
    <!-- 病害修复跟踪 -->
    <DiseaseRepairTail></DiseaseRepairTail>
    <!-- 高风险病害跟踪 -->
    <DiseaseHigh></DiseaseHigh>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'

  import { setComponents } from '@/utils'
  import lib from '@/utils/lib'
  const modulesFiles = import.meta.glob('./Components/*/index.vue', { eager: true })
  setComponents(modulesFiles, getCurrentInstance())
</script>

<style scoped lang="scss">
  .disease-over-view {
  }
</style>
