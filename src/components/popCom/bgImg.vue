<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2023-06-27 11:35:45
 * @LastEditors: tianmengxue 3117180756@qq.com
 * @LastEditTime: 2023-06-27 16:26:25
-->
<template>
  <!-- 进度条背景图 -->
  <div class="event-bg-img">
    <slot></slot>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
  .event-bg-img {
    width: 100%;
    background: linear-gradient(180deg, #002860 0%, rgba(0, 42, 79, 0.85) 100%);
    box-shadow: inset 0px 0px 8px 4px #000a24;
    border: 2px solid #006fc8;
  }
</style>
