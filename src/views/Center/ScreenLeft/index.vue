<!--
 * @Description: 大屏左侧组件
 * @Autor: qian
 * @Date: 2023-06-19 17:04:41
 * @LastEditors: wangjialing wangjialing@suitbim.com
 * @LastEditTime: 2024-06-06 18:41:19
-->
<template>
  <div class="ScreenLeft">
    <img src="@/assets/center/left.png" style="width: 1028px; height: 1968px" />
  </div>
</template>

<script setup></script>
<style lang="scss" scoped>
  .ScreenLeft {
    z-index: 999;
    width: 1028px;
    height: 1968px;

    // padding: 0 48px;
    padding: 20px 24px 0;
    pointer-events: auto;
    background: linear-gradient(90deg, #00324e 0%, rgb(0 50 78 / 0%) 100%);
    border-radius: 0;
  }
</style>
