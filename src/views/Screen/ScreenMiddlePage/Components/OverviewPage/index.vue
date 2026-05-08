<!--
 * @Author: wmf '2399228184@qq.com'
 * @Date: 2025-05-21 09:24:38
 * @LastEditors: wmf '2399228184@qq.com'
 * @LastEditTime: 2025-07-18 15:09:01
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenMiddlePage\Components\OverviewPage\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="overview-page-middle-page">
    <!-- <TopCon></TopCon> -->
    <!-- 掘路工程图例 -->
    <JueRoad></JueRoad>
    <!-- 回溯的时候将这个隐藏 将底部空间腾出 将进度条放长 不然进度条太短了 -->
    <ClassType></ClassType>
    <!-- <ThermodynamicSwitch></ThermodynamicSwitch> -->
    <!-- <Fraction></Fraction> -->
    <!-- <TopChart></TopChart> -->
    <RealTimeVideo></RealTimeVideo>
    <RealTimeAirplaneVideo></RealTimeAirplaneVideo>
    <!-- 时空回溯 -->
    <TimeBacktracking v-if="lib.store().screen.projectId"></TimeBacktracking>
    <!-- 资产类型 -->
    <AssetType v-if="lib.store().storeScreenOverView.scopeOfInspection"></AssetType>
  </div>
</template>

<script setup>
  import RealTimeVideo from '../RealTimeVideo/index.vue'
  import RealTimeAirplaneVideo from '../RealTimeAirplaneVideo/index.vue'
  import AssetType from './Components/AssetType/index.vue' // 资产类型
  import ClassType from './Components/ClassType/index.vue'
  import JueRoad from './Components/JueRoad/index.vue'
  import Fraction from './Components/Fraction/index.vue'
  import TimeBacktracking from './Components/TimeBacktracking/index.vue'
  // import ThermodynamicSwitch from './Components/ThermodynamicSwitch/index.vue'
  // import TopChart from './Components/TopChart/index.vue'
  import TopCon from './Components/TopCon/index.vue'

  import lib from '@/utils/lib'
</script>

<style scoped lang="scss">
  .overview-page-middle-page {
  }
</style>
