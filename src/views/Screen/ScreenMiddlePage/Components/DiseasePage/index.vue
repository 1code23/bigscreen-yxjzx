<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-06-06 17:16:32
 * @LastEditors: wangchen wc19881101@qq.com
 * @LastEditTime: 2024-08-02 16:03:41
 * @FilePath: \stec-bigscreen-yxjzx\src\views\Screen\ScreenMiddlePage\Components\DiseasePage\index.vue
 * @Description:
 *
-->
<template>
  <div class="disease-page-middle">
    <!-- <TopCon></TopCon> -->
    <ClassType></ClassType>
    <MonthYear></MonthYear>
  </div>
</template>

<script setup>
  // import TopCon from './TopCon/index.vue'
  import MonthYear from '../MonthYear/index.vue'
  import ClassType from './ClassType/index.vue'
</script>

<style scoped lang="scss">
  .disease-page-middle {
  }
</style>
