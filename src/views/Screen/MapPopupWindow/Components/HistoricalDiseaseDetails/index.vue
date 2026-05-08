<template>
  <div class="historical-disease-details-pop">
    <PopTitle @handleClose="handleClose">历史病害详情</PopTitle>
    <div class="body-con">
      <RowItem title="病害名称:" text="严重横向裂缝"></RowItem>
      <RowItem title="发现时间:" text="2024-01-30"></RowItem>
      <RowItem title="伤害来源:" text="智能检查"></RowItem>
      <RowItem title="所属道路:" text="延安路高架"></RowItem>
      <RowItem title="所属路段:" text="陕西南路-南京南路"></RowItem>
      <RowItem title="设施类型:" text="车行道"></RowItem>
      <RowItem title="严重程度:" text="严重"></RowItem>
      <RowItem title="照片:">
        <template #text>
          <div style="width: 278.61px; height: 152.79px; border: 2px solid #01a3fe"></div>
        </template>
      </RowItem>
      <RowItem title="路面材料:" text="沥青"></RowItem>
      <RowItem title="路基结构:" text="级配碎石"></RowItem>
      <RowItem title="维修记录:" text="建议采取封层类养护工艺进行处理"></RowItem>
      <RowItem title="病害工单:" text="已接收"></RowItem>
      <RowItem title="处置策略:" text="立即处理"></RowItem>

      <RowItem title="修理状态:" text="立即处理"></RowItem>
      <RowItem title="照片:">
        <template #text>
          <div style="width: 278.61px; height: 152.79px; border: 2px solid #01a3fe"></div>
        </template>
      </RowItem>
    </div>
  </div>
</template>

<script>
  export default {
    name: ''
  }
</script>
<script setup>
  import { reactive, ref } from 'vue'

  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'
  const handleClose = inject('handleClose')
</script>

<style scoped lang="scss">
  .historical-disease-details-pop {
    // width: 574px;
    // height: 1056px;
    width: 600px;
    height: 1262px;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/HistoricalDiseaseDetailsBg.png') no-repeat center;
    background-size: cover;
    .body-con {
      padding: 0 37px;
    }
  }
</style>
