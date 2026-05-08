<template>
  <div class="popup-bg-container">
    <div class="header"></div>
    <div class="content">
      <slot></slot>
    </div>
    <div class="footer"></div>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
  .popup-bg-container {
    position: absolute;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;

    // border: 1px solid red;
    .header {
      width: 100%;
      height: 20px;
      background: url('@/assets/CommonPopup/popupHeadBg.png') no-repeat;
      background-size: 100% 100%;
    }
    .content {
      flex: 1;
      padding: 16px;
      background: url('@/assets/CommonPopup/popupContentBg.png') no-repeat;
      background-size: 100% 100%;

      //   border: 1px solid red;
    }
    .footer {
      width: 100%;
      height: 20px;
      background: url('@/assets/CommonPopup/popupFootBg.png') no-repeat;
      background-size: 100% 100%;
    }
  }
</style>
