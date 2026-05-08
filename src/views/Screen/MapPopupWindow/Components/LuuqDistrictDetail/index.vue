<template>
  <div class="luuq-district-detail-pop">
    <PopTitle>路格详情</PopTitle>
    <div class="body-con">
      <RowItem title="路格:" text="XXX路"></RowItem>
      <RowItem title="路格里程:" text="2024-01-30"></RowItem>
      <RowItem title="道路等级:" text="植入"></RowItem>
      <PopTitle :isShowClose="false">路格巡检概览</PopTitle>
      <RowItem title="最近巡检时间:" text="2024-06-09"></RowItem>
      <RowItem title="当前病害总数:" text="13"></RowItem>
      <RowItem title="PQI:" text="95.1"></RowItem>
      <RowItem title="PQI评级:" text="A"></RowItem>
    </div>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'
</script>

<style scoped lang="scss">
  .luuq-district-detail-pop {
    width: 600px;
    height: 632.45px;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsBg.png') no-repeat center;
    background-size: 100% 100%;
    .body-con {
      padding: 0 37px;
    }
  }
</style>
