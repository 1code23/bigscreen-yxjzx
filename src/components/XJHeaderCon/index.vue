<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-05-20 17:25:35
 * @LastEditors: yaozhen 2714399507@qq.com
 * @LastEditTime: 2024-07-26 15:04:10
 * @FilePath: \bigscreen-yxjzx\src\components\XJHeaderCon\index.vue
 * @Description:
 *
-->
<template>
  <div class="xj-header-con-container">
    <div class="icon"></div>
    <span class="title">{{ title }}</span>
    <slot name="right"></slot>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'
  const props = defineProps({
    title: {
      type: String,
      default: ''
    },
    date: {
      type: String,
      default: ''
    }
  })
</script>

<style scoped lang="scss">
  .xj-header-con-container {
    display: flex;
    align-items: center;
    width: 100%;
    height: 42px;
    .icon {
      width: 7px;
      height: 37px;
      background: #44dfff;
    }
    .title {
      margin-left: 10px;
      font-family: PangMenZhengDao;
      font-size: 42px;
      color: #ffffff;
    }
  }
</style>
