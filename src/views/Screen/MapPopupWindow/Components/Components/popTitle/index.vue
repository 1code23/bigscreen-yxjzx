<template>
  <div class="pop-title-com popup-top-container popup-title">
    <img src="@/assets/MapPopupWindow/headerLeft.png" />
    <span class="title">
      <slot></slot>
    </span>
    <img src="@/assets/MapPopupWindow/headerRight.png" />
    <img v-show="isShowClose" class="close" @click="handleCloseClick" src="@/assets/MapPopupWindow/close.png" />
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'
  defineProps({
    isShowClose: {
      // 关闭按钮是否展示默认展示
      type: Boolean,
      default: true
    }
  })
  const emits = defineEmits(['handleClose'])
  const handleClose = inject('handleClose')
  const handleCloseClick = () => {
    emits('handleClose')
    handleClose()
  }
</script>

<style scoped lang="scss">
  .pop-title-com {
    position: relative;
    height: 100px;
    line-height: 100px;
    text-align: center;
    cursor: move;
    img,
    span {
      display: inline-block;
      vertical-align: middle;
    }
    .close {
      position: absolute;
      top: 24px;
      right: 25px;
      cursor: pointer;
    }
    .title {
      padding: 0 16px;
      font-family: YouSheBiaoTiHei;
      font-size: 38px;
      font-style: normal;
      font-weight: 400;
      color: #ffffff;
      text-transform: none;
    }
  }
</style>
