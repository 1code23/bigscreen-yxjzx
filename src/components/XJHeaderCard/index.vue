<!--
 * @Author: yaozhen 2714399507@qq.com
 * @Date: 2024-05-29 16:01:44
 * @LastEditors: fuyunzhi 2064721847@qq.com
 * @LastEditTime: 2024-06-06 17:02:21
 * @FilePath: \bigscreen-yxjzx\src\components\XJHeaderCard\index.vue
 * @Description:
 *
-->
<template>
  <div class="xj-header-card">
    <span class="text">{{ title }}</span>
    <span class="date">{{ date }}</span>
    <div class="right-con">
      <slot name="right"></slot>
    </div>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  defineProps({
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
  .xj-header-card {
    display: flex;
    align-items: center;

    // justify-content: space-between;

    // width: 956px;
    width: 820px;
    height: 90px;
    line-height: 90px;
    background: url('@/assets/images/GroupHeader.png') no-repeat center;
    background-size: 100% 100%;
    .text {
      padding-left: 31px;

      // font-family: PangMenZhengDao, PangMenZhengDao;
      // margin-top: -15px;
      font-family: YouSheBiaoTiHei;
      font-size: 48px;
      font-style: normal;
      font-weight: 400;

      // line-height: 70px;
      color: #ffffff;
      text-align: left;

      // text-shadow: 0 0 8px #01a3fe;
      text-transform: none;
      letter-spacing: 10px;
    }
    .date {
      font-family: YouSheBiaoTiHei;
      font-size: 28px;
      color: #ffffff;
      text-align: left;
    }
    .right-con {
      // margin-right: 60px;
    }
  }
</style>
