<!--
 * @Author: wangjialing wangjialing@suitbim.com
 * @Date: 2024-01-18 09:44:14
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-04-30 14:55:41
 * @FilePath: \stec-bigscreen-yxjzx\src\App.vue
 * @Description:
 *
-->
<template>
  <!-- <div class="app-container" id="player"> -->
  <router-view />

  <!-- </div> -->
</template>
<script>
  export default {
    name: 'App'
  }
</script>
<script setup>
  import useStore from '@/store'
  const { storeScreenData } = useStore()

  // 获取基础数据
  // storeScreenData.getModeCodeMileageRelation()
  // storeScreenData.getDeviceTreeType()
  // import { onMounted } from 'vue'

  // import autofit from 'autofit.js'
  // onMounted(() => {
  //   // 自适应
  //   autofit.init({
  //     designHeight: 1080,
  //     designWidth: 1920,
  //     renderDom: '#app',
  //     resize: true,
  //     ignore: [
  //       {
  //         el: '.ignoreAutoFit'
  //       }
  //     ]
  //   })
  // })
</script>
<style lang="scss">
  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    list-style: none;
    user-select: none;
  }
  #streamingVideo,
  .app-container {
    position: absolute;
    inset: 0;
    z-index: 0;
  }
  .app-content {
    position: absolute;
    inset: 0;
    z-index: 1;
  }
</style>
