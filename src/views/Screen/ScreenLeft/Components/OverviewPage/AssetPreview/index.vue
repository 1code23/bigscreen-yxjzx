<!--
 * @Author: lugege 2307332659@qq.com
 * @Date: 2024-05-23 13:57:30
 * @LastEditors: fuyunzhi 2064721847@qq.com
 * @LastEditTime: 2024-06-11 16:47:35
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\OverviewPage\AssetPreview\index.vue
 * @Description:
 *
-->
<!-- 资产总览 -->
<template>
  <div class="asset-preview">
    <XJHeaderCard title="巡检范围"></XJHeaderCard>
    <InspectionRange></InspectionRange>
  </div>
</template>

<script setup>
  import { onMounted, ref, watch } from 'vue'

  import assetSelects from './Components/assetSelects.vue'
  import InspectionRange from './Components/InspectionRange/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'

  import lib from '@/utils/lib'
  const { api } = lib
  const queryParams = ref({
    structureResourceId: null
  })
</script>

<style scoped lang="scss">
  .asset-preview {
    // height: 1115px;
    // height: 693px;
  }
</style>
