<!-- 路面技术状况评价弹框 -->
<template>
  <div class="pavement-behavior-pop">
    <img src="@/assets/images/pavementBehaviorPop.png" />
    <div class="close" @click="handleClose"></div>
  </div>
</template>

<script>
  export default {
    name: ''
  }
</script>
<script setup>
  import { inject, reactive, ref } from 'vue'
  const handleClose = inject('handleClose')
</script>

<style scoped lang="scss">
  .pavement-behavior-pop {
    .close {
      position: absolute;
      top: 10px;
      right: 10px;
      display: inline-block;
      width: 40px;
      height: 40px;
      cursor: pointer;
    }
  }
</style>
