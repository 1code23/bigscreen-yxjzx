<template>
  <div class="manual-container">
    <div class="manual-title flex items-baseline">
      需人工校核：
      <ZnCountTo class="value-text" :end-val="statisticsData.autoCheckCount" />
      <div class="value-text">条</div>
    </div>
    <div class="manual-content">
      <div class="w162 h227 manual-check">
        <div class="mt-43">已校核</div>
        <div class="font-[PangMenZhengDao] color-#27FF00 font-size-48 mt-24">
          <ZnCountTo :end-val="statisticsData.checkTrueCount" />
        </div>
        <div class="font-size-20 font-weight-400 mt-5">(条)</div>
      </div>

      <div class="w64 h227 flex items-center justify-center">
        <img src="@/assets/ScreenRight/OverviewPage/disease/processManualLeft.png" class="w50 h36" />
      </div>
      <div class="flex-1 h227 manual-line-container">
        <div class="manual-line">是否非病害</div>
        <div class="flex items-center justify-center">
          <img src="@/assets/ScreenRight/OverviewPage/disease/processManualContentArrow.png" class="w19 h13" />
        </div>
        <div class="manual-line">是否范围外</div>
        <div class="flex items-center justify-center">
          <img src="@/assets/ScreenRight/OverviewPage/disease/processManualContentArrow.png" class="w19 h13" />
        </div>
        <div class="manual-line">是否修补病害</div>
        <div class="flex items-center justify-center">
          <img src="@/assets/ScreenRight/OverviewPage/disease/processManualContentArrow.png" class="w19 h13" />
        </div>
        <div class="manual-line">是否病害类型错误</div>
      </div>
      <div class="w64 h227 flex items-center justify-center">
        <img src="@/assets/ScreenRight/OverviewPage/disease/processManualRight.png" class="w50 h36" />
      </div>
      <div class="w162 h227 manual-checking">
        <div class="mt-43">校核中</div>
        <div class="font-[PangMenZhengDao] color-#00E2FF font-size-48 mt-24"><ZnCountTo :end-val="statisticsData.checkFalseCount" /></div>
        <div class="font-size-20 font-weight-400 mt-5">(条)</div>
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

<style scoped lang="scss">
  .manual-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 351px;
    padding: 18px 48px;
    background: rgb(0 145 255 / 9%);
    border: 1px solid rgb(55 177 253 / 29%);
    border-radius: 9px;
    .manual-title {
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
        color: #00eeff;
      }
    }
    .manual-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: 227px;
      .manual-check {
        font-family: Alibaba-PuHuiTi;
        font-size: 26px;
        font-weight: 500;
        line-height: 30px;
        color: #ffffff;
        text-align: center;
        background: url('@/assets/ScreenRight/OverviewPage/disease/processManualBg.png') no-repeat center center;
        background-size: cover;
      }
      .manual-checking {
        font-family: Alibaba-PuHuiTi;
        font-size: 26px;
        font-weight: 500;
        line-height: 30px;
        color: #ffffff;
        text-align: center;
        background: url('@/assets/ScreenRight/OverviewPage/disease/processManualBg.png') no-repeat center center;
        background-size: cover;
      }
      .manual-line-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        width: 290px;
        height: 227px;
        .manual-line {
          width: 290px;
          height: 34px;
          font-family: Alibaba-PuHuiTi;
          font-size: 20px;
          font-weight: 500;
          line-height: 34px;
          color: #ffffff;
          text-align: center;
          background: url('@/assets/ScreenRight/OverviewPage/disease/processManualContent.png');
          background-size: cover;
        }
      }
    }
  }
</style>
