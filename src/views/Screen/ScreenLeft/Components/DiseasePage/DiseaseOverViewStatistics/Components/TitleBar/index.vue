<template>
  <div class="title-bir-disease">
    <slot></slot>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'
</script>

<style scoped lang="scss">
  .title-bir-disease {
    &::before {
      display: inline-block;
      width: 7px;
      height: 37px;
      margin-right: 10px;
      content: '';
      background: #44dfff;
    }

    font-family: 'PangMenZhengDaoBiaoTiTiMianFeiBan-4';
    font-size: 42px;
    font-style: normal;
    font-weight: 400;
    line-height: 123px;
    color: #ffffff;
    text-align: left;
    text-transform: none;
  }
</style>
