<!--
 * @Author: 吴雨阳 2051374@tongji.edu.cn
 * @Date: 2024-05-30 09:43:04
 * @LastEditors: 吴雨阳 2051374@tongji.edu.cn
 * @LastEditTime: 2024-05-30 11:19:28
 * @FilePath: \yxjzx\src\views\Screen\ScreenLeft\Components\OverviewPage\index.vue
 * @Description:
 *
-->
<template>
  <div class="overview-page-left">
    <AssetPreview />
    <AssetChange />
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  import AssetChange from './AssetChange/index.vue'
  import AssetPreview from './AssetPreview/index.vue'
</script>

<style scoped lang="scss">
  .overview-page-left {
  }
</style>
