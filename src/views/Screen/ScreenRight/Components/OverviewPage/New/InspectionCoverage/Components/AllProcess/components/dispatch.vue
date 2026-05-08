<template>
  <div class="dispatch-container">
    <div class="dispatch-bg"></div>
    <div class="dispatch-content">
      <div class="dispatch-content-label">
        <ZnCountTo :end-val="statisticsData.ypdCount" />
      </div>
      <div class="dispatch-content-value">已派单</div>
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
  .dispatch-container {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 160px;
    background: rgb(0 145 255 / 9%);
    border: 1px solid rgb(55 177 253 / 29%);
    border-radius: 9px;
    .dispatch-bg {
      width: 318px;
      height: 124px;
      margin-top: 16px;
      background: url('@/assets/ScreenRight/OverviewPage/disease/processDispatchBg.png') no-repeat center center;
      background-size: cover;
    }
    .dispatch-content {
      position: absolute;
      top: 10px;
      left: 50%;
      z-index: 99;
      width: 200px;
      height: 120px;
      text-align: center;
      transform: translateX(-50%);
      .dispatch-content-label {
        width: 100%;
        height: 56px;
        font-family: PangMenZhengDao;
        font-size: 56px;
        font-weight: 400;
        line-height: 56px;
        color: #d8ff00;
      }
      .dispatch-content-value {
        width: 100%;
        height: 32px;
        font-family: Alibaba-PuHuiTi;
        font-size: 32px;
        font-weight: 400;
        line-height: 32px;
        color: #ffffff;
      }
    }
  }
</style>
