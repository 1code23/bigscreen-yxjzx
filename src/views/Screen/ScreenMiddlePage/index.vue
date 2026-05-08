<!--
 * @Description: 地图上方面板
 * @Autor: qian
 * @Date: 2023-06-19 17:04:41
 * @LastEditors: qianlong
 * @LastEditTime: 2024-10-29 09:57:38
-->
<template>
  <div class="ScreenMiddlePage">
    <!-- v-show="activePage != 'OverviewPage'" -->
    <TiltSwitch></TiltSwitch>
    <CimSwitch></CimSwitch>
    <ThermodynamicSwitch v-if="isShowBaiduMap"></ThermodynamicSwitch>
    <component :is="activePage"></component>
    <!-- <MonthYear></MonthYear> -->
    <!-- 实时视频 -->
    <!-- <RealTimeVideo></RealTimeVideo> -->
  </div>
</template>

<script setup>
  import { computed, onMounted, ref } from 'vue'

  import useStore from '@/store'
  import lib from '@/utils/lib'

  const { screen } = useStore()
  import { setComponents } from '@/utils'
  const modulesFiles = import.meta.glob('./Components/*/index.vue', { eager: true })
  setComponents(modulesFiles, getCurrentInstance())

  const activePage = computed(() => {
    return screen.activePage
  })
  const isShowBaiduMap = computed(() => {
    return !screen.isCimMap
  })

  const isMounted = ref(false)
  onMounted(() => {
    isMounted.value = true
  })
</script>
<style lang="scss" scoped>
  .ScreenMiddlePage {
    position: absolute;

    // z-index: 11;
    z-index: 1;
    width: 100%;
    height: 100%;
  }
</style>
