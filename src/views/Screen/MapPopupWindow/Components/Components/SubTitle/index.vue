<template>
  <div class="sub-title-com">
    <div class="title">
      <slot></slot>
    </div>
    <img style="width: 100%" src="@/assets/MapPopupWindow/line.png" />
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'
</script>

<style scoped lang="scss">
  .sub-title-com {
    position: relative;
    height: 50px;
    margin-bottom: 16px;
    .title {
      font-family: 'Source Han Sans SC';
      font-size: 32px;
      font-style: normal;
      font-weight: bold;
      color: #ffffff;
      text-transform: none;
    }
  }
</style>
