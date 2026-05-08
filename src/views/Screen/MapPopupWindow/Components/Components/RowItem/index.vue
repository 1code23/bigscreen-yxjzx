<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2024-05-23 10:29:25
 * @Description:
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\MapPopupWindow\Components\Components\RowItem\index.vue
 * @LastEditTime: 2025-12-22 15:09:06
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<template>
  <div class="row-item-com-pop" :style="{ margin: props.margin }">
    <span class="item-name" :style="`color:${props.color}`">
      {{ title }}
    </span>
    <span class="item-text">
      <slot name="text"></slot>
      {{ text }}
    </span>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  // import vTooltip from '@Common/directives/tooltip/index.js'
  import vTooltip from '@/directives/tooltip/index.js'
  const props = defineProps({
    title: {
      type: String,
      default: ''
    },
    text: {
      type: String,
      default: ''
    },
    color: {
      type: String,
      default: '#8db6cd'
    },
    bgColor: {
      type: String,
      default: 'rgb(27 189 201 / 30%)'
    }
  })
</script>

<style scoped lang="scss">
  .row-item-com-pop {
    display: flex;
    padding: 0 18px;
    margin-bottom: 7px;
    background: linear-gradient(125deg, v-bind(bgcolor) 0%, rgb(14 26 101 / 0%) 100%);
    border-radius: 36px;
    .item-name,
    .item-text {
      display: inline-block;
      font-family: 'Source Han Sans CN';
      font-size: 28px;
      font-style: normal;
      font-weight: 400;
      line-height: 50px;
      text-shadow: 0 8px 8px rgb(0 0 0 / 25%);
      vertical-align: middle;
    }
    .item-name {
      display: flex;

      // padding-right: 10px;
      font-size: 28px;
      font-style: normal;
      font-weight: bold;

      // line-height: 67px;
      color: #95e6ff;
      text-align: left;
      text-transform: none;

      // width: 180px;
    }
    .item-text {
      flex: 1;
      justify-content: right;
      padding-right: 27px;
      color: #ffffff;
      text-align: right;
      text-transform: none;
      word-break: break-all;
    }
  }
</style>
