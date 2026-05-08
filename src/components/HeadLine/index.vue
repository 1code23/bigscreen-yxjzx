<template>
  <div class="headline-container">
    <div class="headline-title">
      <slot name="title"></slot>
    </div>

    <div class="headline-content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  defineOptions({
    name: 'HeadLine'
  })
  const pickerOptions = ref({
    styles: {
      backgroundColor: 'red'
    }
  })
</script>

<style lang="scss" scoped>
  .headline-container {
    position: relative;
    width: 480px;
    font-family: Alibaba-PuHuiTi;
    font-size: 24px;
    font-weight: bold;
    line-height: 40px;
    color: #ffffff;
    .headline-title {
      width: 480px;
      height: 40px;
      padding-left: 36px;
      background: url('@/assets/headline.png');
    }
    .headline-content {
      position: relative;

      //width: 544px;
      margin-top: 16px;

      //background: linear-gradient(139deg, rgb(9 38 72 / 80%) 0%, rgb(7 31 58 / 90%) 100%, rgb(0 45 96 / 90%) 100%);
      //border-radius: 2px;
    }
    :deep(.el-input__inner) {
      height: 22px;
      min-height: 22px !important;
      padding: 0 0 0 10px;
      margin-left: 10px;
      font-family: Arial, Arial-Regular;
      font-size: 14px;
      font-weight: 400;
      line-height: 22px;
      color: #8dd8ff;
      cursor: pointer;

      // background: #1a91f2;
      background: none;
      background-size: cover;
      border: none;
    }
  }
</style>
