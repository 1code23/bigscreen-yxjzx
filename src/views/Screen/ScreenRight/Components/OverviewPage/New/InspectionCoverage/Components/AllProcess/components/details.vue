<template>
  <div class="details-container">
    <div class="details-content">
      <div class="details-item details-left-top">
        <div class="details-item-label">病害信息校验</div>
        <div class="details-item-value">
          <ZnCountTo :end-val="statisticsData.oriDiseaseCheckCount" />
          <div class="unit-text">条</div>
        </div>
      </div>
      <div class="details-item details-left-bottom">
        <div class="details-item-label text-left">严重等级分类</div>
        <div class="details-item-level">
          <div>
            轻:
            <span class="color-#00FF80">{{ statisticsData.lightCount }}</span>
            条
          </div>
          <div>
            中:
            <span class="color-#FF9900">{{ statisticsData.middleCount }}</span>
            条
          </div>
          <div>
            重:
            <span class="color-#FF0000">{{ statisticsData.weightCount }}</span>
            条
          </div>
          <div>
            不分级:
            <span class="color-#00EBFF">{{ statisticsData.neLevelCount }}</span>
            条
          </div>
        </div>
      </div>
      <div class="details-item details-right-top">
        <div class="details-item-value">
          <ZnCountTo :end-val="statisticsData.customCount" />
          <div class="unit-text">条</div>
        </div>
        <div class="details-item-label">病害自定义筛选</div>
      </div>
      <div class="details-item details-right-bottom">
        <div class="details-item-value">
          <ZnCountTo :end-val="statisticsData.mergeCount" />
          <div class="unit-text">条</div>
        </div>
        <div class="details-item-label">病害去重融合</div>
      </div>
      <div class="details-item details-top-center">
        <ZnCountTo :end-val="statisticsData.autoCheckCount" />

        <div class="font-size-16">条</div>
      </div>
      <div class="details-item details-bottom-center">智能研判</div>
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
  .details-container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 432px;
    background: rgb(0 145 255 / 9%);
    border: 1px solid rgb(55 177 253 / 29%);
    border-radius: 9px;
    .details-content {
      position: relative;
      width: 783px;
      height: 364px;
      background-image: url('@/assets/ScreenRight/OverviewPage/disease/processDetailsBg.png');
      background-size: cover;
      .details-item {
        position: absolute;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        width: 200px;
        height: 86px;
        background-size: cover;
        .details-item-label {
          font-family: Alibaba-PuHuiTi;
          font-size: 24px;
          font-weight: 400;
          color: #ffffff;
        }
        .details-item-value {
          display: flex;
          align-items: baseline;
          font-family: Alibaba-PuHuiTi;
          font-size: 36px;
          font-weight: bold;
          color: #ffffff;
          text-align: center;
          .unit-text {
            font-size: 16px;
          }
        }
        &.details-left-top {
          top: 5px;
          left: 108px;
          width: 146px;
        }
        &.details-right-top {
          top: 5px;
          right: 108px;
          width: 170px;
        }
        &.details-right-bottom {
          right: 108px;
          bottom: 12px;
          width: 170px;
        }
        &.details-left-bottom {
          bottom: 12px;
          left: 116px;
          width: 200px;
          .details-item-level {
            display: flex;
            flex-wrap: wrap;
            width: 100%;
            height: 70px;
            font-size: 16px;
            color: #ffffff;
            div {
              display: flex;
              align-items: baseline;
              width: 50%;
              height: 30px;
              line-height: 30px;
              white-space: nowrap;
              span {
                font-size: 24px;
                font-weight: bold;
              }
            }
          }
        }
        &.details-top-center {
          top: 10px;
          left: 50%;
          display: flex;
          flex-direction: row;
          align-items: baseline;
          justify-content: center;
          height: 40px;
          font-size: 36px;
          font-weight: bold;
          line-height: 40px;
          color: #ffff58;
          transform: translateX(-50%);
        }
        &.details-bottom-center {
          bottom: 35px;
          left: 50%;
          display: flex;
          height: 40px;
          font-family: PangMenZhengDao;
          font-size: 32px;
          font-weight: 400;
          line-height: 40px;
          color: #ffffff;
          text-align: center;
          transform: translateX(-50%);
        }
      }
    }
  }
</style>
