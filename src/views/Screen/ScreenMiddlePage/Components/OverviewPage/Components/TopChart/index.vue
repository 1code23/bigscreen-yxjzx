<template>
  <div class="top-chart-container">
    <div class="left">
      <div class="left-item" v-for="(item, index) in allYearData" :key="index">
        <roseChart :data="item"></roseChart>
        <div class="title">{{ item.title }}</div>
      </div>
    </div>
    <div class="right">
      <div class="left-item" v-for="(item, index2) in nowYearData" :key="index2">
        <roseChart :data="item"></roseChart>
        <div class="title">{{ item.title }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import roseChart from './Components/roseChart.vue'
  const allYearData = ref([
    { title: '全年巡检里程', pro: '50%', num: '9150km', data: [4575, 9150], color: ['#50E1EC', '#2471FF'] },
    { title: '全年巡检次数', pro: '50%', num: '122次', data: [61, 122], color: ['#50E1EC', '#2471FF'] }
  ])
  const nowYearData = ref([
    { title: '本轮巡检任务', pro: '50%', num: '75km', data: [37.5, 75], color: ['#44EBB8', '#44C9EB'] },
    { title: '今日车训工单', pro: '100%', num: '75km', data: [75], color: ['#44EBB8', '#44C9EB'] },
    { title: '今日人训工单', pro: '80%', num: '75km', data: [60, 75], color: ['#44EBB8', '#44C9EB'] }
  ])
</script>

<style lang="scss" scoped>
  .top-chart-container {
    position: absolute;
    top: 16px;
    left: 282px;
    display: flex;
    .title {
      width: 169px;
      height: 30px;
      font-family: PangMenZhengDao;
      font-size: 28px;
      font-weight: 400;
      color: #ffffff;
    }
    .left {
      display: flex;
      justify-content: space-between;
      width: 624px;
      height: 219px;
      padding: 10px 75px;
      background: url('@/assets/ScreenMiddle/OverviewPage/topBg.png');
      background-size: 100% 100%;
    }
    .right {
      display: flex;
      justify-content: space-between;
      width: 815px;
      height: 219px;
      padding: 10px 75px;
      margin-left: 20px;
      background: url('@/assets/ScreenMiddle/OverviewPage/topBg2.png');
      background-size: 100% 100%;
    }
  }
</style>
