<!--
 * @Author: lugege 2307332659@qq.com
 * @Date: 2024-05-23 13:57:30
 * @LastEditors: fuyunzhi 2064721847@qq.com
 * @LastEditTime: 2024-06-11 16:51:36
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\OverviewPage\AssetChange\index.vue
 * @Description:
 *
-->
<!-- 重点关注病害 -->
<template>
  <div class="asset-change">
    <XJHeaderCard title="巡查作业"></XJHeaderCard>
    <OverallSituation />
    <TodayStation />
  </div>
</template>

<script setup lang="jsx">
  import OverallSituation from './Components/overallSituation.vue' // 项目整体作业情况
  import TodayStation from './Components/TodayStation/index.vue' // 今日状况
  import TableCon from '@/components/TableCon/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'

  import lib from '@/utils/lib'
</script>

<style scoped lang="scss">
  .asset-change {
  }
</style>
