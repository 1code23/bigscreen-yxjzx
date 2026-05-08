<!-- 路面状况预测 -->
<template>
  <div class="PavementConditionPredictionPop">
    <img src="@/assets/images/evaluateRightPop.png" />
    <div class="close" @click="handleClose"></div>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'
  const handleClose = inject('handleClose')
</script>

<style scoped lang="scss">
  .PavementConditionPredictionPop {
    .close {
      position: absolute;
      top: 10px;
      right: 10px;
      z-index: 999;
      display: inline-block;
      width: 40px;
      height: 40px;
      cursor: pointer;
    }
  }
</style>
