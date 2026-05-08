<template>
  <div class="popup-sub-title-container">
    <span>{{ title }}</span>
    <slot></slot>
  </div>
</template>

<script setup>
  defineProps({
    title: {
      type: String,
      default: ''
    }
  })
</script>
<style lang="scss" scoped>
  .popup-sub-title-container {
    width: 100%;
    height: 22px;
    padding: 0 16px;
    margin: 16px 0;
    font-family: Alibaba-PuHuiTi;
    font-size: 16px;
    font-weight: normal;
    line-height: 22px;
    color: #ffffff;
    background: url('@/assets/CommonPopup/subTitleBg.png') no-repeat;
    background-size: 100% 100%;
  }
</style>
