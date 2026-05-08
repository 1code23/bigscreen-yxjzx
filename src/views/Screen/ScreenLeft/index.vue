<!--
 * @Description: 大屏左侧组件
 * @Autor: qian
 * @Date: 2023-06-19 17:04:41
 * @LastEditors: qian
 * @LastEditTime: 2024-05-29 17:46:14
-->
<template>
  <div class="ScreenLeft" :class="[activePage]">
    <component :is="activePage"></component>
  </div>
</template>

<script setup>
  import { computed, getCurrentInstance } from 'vue'

  import useStore from '@/store'
  import { setComponents } from '@/utils'
  const { screen } = useStore()
  const modulesFiles = import.meta.glob('./Components/*/index.vue', { eager: true })
  setComponents(modulesFiles, getCurrentInstance())

  const activePage = computed(() => {
    return screen.activePage
  })
</script>
<style lang="scss" scoped>
  .ScreenLeft {
    z-index: 999;
    width: $screen-left-width;
    height: $screen-left-height;

    // padding: 0 48px;
    padding: 20px 24px 0;
    pointer-events: auto;
    background: linear-gradient(90deg, #00324e 0%, rgb(0 50 78 / 40%) 100%);
    border-radius: 0;
  }
</style>
