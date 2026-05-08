<template>
  <div class="line-pop-com-pop">
    <div>{{ data.roadName || '--' }}</div>
    <div>{{ data.name || '' }}</div>
  </div>
</template>

<script setup lang="tsx">
  interface LinePopProps {
    data?: any
  }
  const props = withDefaults(defineProps<LinePopProps>(), {
    data: null
  })
</script>

<style scoped lang="scss">
  .line-pop-com-pop {
    padding: 20px;
    font-size: 24px;
    line-height: 30px;
    color: #ffffff;
    text-align: center;
    background: url('@/assets/ScreenMiddle/OverviewPage/diseasePopBg.png') no-repeat center;
    background-size: 100% 100%;
  }
</style>
