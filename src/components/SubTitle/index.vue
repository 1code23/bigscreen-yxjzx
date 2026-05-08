<template>
  <div class="sub-headline-container">
    <slot></slot>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
  .sub-headline-container {
    position: relative;
    width: 480px;
    height: 20px;
    padding-left: 12px;
    font-family: Alibaba-PuHuiTi;
    font-size: 16px;
    font-weight: bold;
    line-height: 14px;
    color: #ffffff;
    background: url('@/assets/subTitle.png') no-repeat;
  }
</style>
