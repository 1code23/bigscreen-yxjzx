<template>
  <div class="summary-container">
    <div class="summary-title flex">
      病害线索：
      <ZnCountTo class="value-text" :start-val="0" :end-val="statisticsData.oriDiseaseCount" />
      <div class="value-text">条</div>
    </div>
    <div class="summary-content">
      <div class="summary-content-item">
        <div class="summary-content-item-label">智能化巡检</div>
        <div class="summary-content-item-value flex items-baseline">
          <ZnCountTo class="value-text" :start-val="0" :end-val="statisticsData.oriDiseaseZNCount" />

          <div class="unit-text">条</div>
        </div>
      </div>
      <div class="summary-content-item manual-inspection">
        <div class="summary-content-item-label">人工巡检</div>
        <div class="summary-content-item-value flex items-baseline">
          <ZnCountTo class="value-text" :start-val="0" :end-val="statisticsData.oriDiseaseRGCount" />
          <div class="unit-text">条</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ZnCountTo } from 'znyg-frontend-common'

  const props = withDefaults(
    defineProps<{
      statisticsData: any
    }>(),
    {
      statisticsData: () => {}
    }
  )
</script>

<style scoped>
  .summary-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 208px;
    padding: 16px 32px 16px 16px;
    background: rgb(0 145 255 / 9%);
    border: 1px solid rgb(55 177 253 / 29%);
    border-radius: 9px;
    .summary-title {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 720px;
      height: 60px;
      font-size: 32px;
      font-weight: 400;
      line-height: 60px;
      color: #ffffff;
      text-align: center;
      background: url('@/assets/ScreenRight/OverviewPage/disease/processSummaryTitleBg.png') no-repeat center center;
      background-size: cover;
      .value-text {
        font-family: Alibaba-PuHuiTi;
        color: #ffce00;
      }
    }
    .summary-content {
      display: flex;
      justify-content: space-between;
      width: 100%;
      height: 92px;
      .summary-content-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 346px;
        height: 92px;
        padding: 0 24px;
        font-size: 34px;
        font-weight: bold;
        background-image: url('@/assets/ScreenRight/OverviewPage/disease/processSummaryItemBg1.png');
        background-size: cover;
        &.manual-inspection {
          background-image: url('@/assets/ScreenRight/OverviewPage/disease/processSummaryItemBg1.png');
        }
        .summary-content-item-label {
          font-family: 'Source Han Sans SC';
          color: #97fff1;
        }
        .summary-content-item-value {
          font-family: Alibaba-PuHuiTi;
          color: #00fff7;
          .unit-text {
            margin-left: 2px;
            font-size: 24px;
            color: #ffffff;
          }
        }
      }
    }
  }
</style>
