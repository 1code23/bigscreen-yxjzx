<!-- 病害总览与统计 -->
<template>
  <div class="disease-over-view">
    <XJHeaderCard
      :title="`病害总览与统计`"
      :date="`（${lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[0]}~${
        lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[1]
      }）`"></XJHeaderCard>
    <!-- 病害总览 -->
    <OverView></OverView>
    <!-- 病害分类统计 -->
    <Statistic></Statistic>
    <!-- 病害空间分布 -->
    <SpacialDistribution></SpacialDistribution>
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
