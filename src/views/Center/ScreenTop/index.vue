<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-06-04 15:52:47
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-06-06 13:38:57
 * @FilePath: \stec-bigscreen-yxjzx\src\views\Screen\ScreenTop\index.vue
 * @Description:                                                            
 *
-->
<template>
  <div class="ScreenTop">
    <span class="title">智慧巡检中心</span>
  </div>
</template>

<style lang="scss" scoped>
  .ScreenTop {
    position: absolute;
    z-index: 999;
    width: $screen-width;
    height: $screen-top-height;
    background: url('@/assets/images/headerTop.png') no-repeat center;
    background-size: cover;
    display: flex;
    .title {
      font-family: YouSheBiaoTiHei;
      font-weight: 400;
      font-size: 96px;
      color: #ffffff;
      line-height: 56px;
      text-shadow: 0px 0px 18px #00d1ff;
      text-align: center;
      font-style: normal;
      text-transform: none;
      margin: auto;
      display: inline-block;
    }
  }
</style>
