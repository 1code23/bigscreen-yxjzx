<template>
  <div class="disease-clue-title flex justify-between">
    <div class="flex-1">{{ props.title }}</div>
    <div class="flex-1 font-size-24 disease-clue-title-right" :style="{ color: props.color }">
      <span class="font-size-46">{{ props.count }}</span>
      条
    </div>
  </div>
</template>

<script setup lang="ts">
  const props = withDefaults(
    defineProps<{
      title?: string
      count?: number | string
      color?: string
    }>(),
    {
      color: '#3EDEFF'
    }
  )
</script>

<style scoped lang="scss">
  .disease-clue-title {
    width: 100%;
    height: 58px;
    font-family: 'Alibaba PuHuiTi';
    font-size: 30px;
    font-weight: 500;
    line-height: 58px;
    color: #ffffff;
    text-align: center;
    background-image: url('@/assets/ScreenRight/OverviewPage/disease/clueTitleBg.png');
    background-size: cover;
    .disease-clue-title-right {
      font-family: 'Source Han Sans SC-Bold';
    }
  }
</style>
