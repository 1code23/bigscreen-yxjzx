<template>
  <div class="sub-headline-container">
    <slot></slot>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
  .sub-headline-container {
    position: relative;
    width: 100%;
    height: 20px;
    padding-left: 22px;
    font-family: Alibaba-PuHuiTi;
    font-size: 16px;
    font-weight: bold;
    line-height: 16px;
    color: #ffffff;
    background: url('@/assets/subheadline.png');
  }
</style>
