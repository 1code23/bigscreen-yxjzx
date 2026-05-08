<!--
 * @Description: 地图上方面板
 * @Autor: qian
 * @Date: 2023-06-19 17:04:41
 * @LastEditors: wangjialing wangjialing@suitbim.com
 * @LastEditTime: 2024-06-06 18:43:54
-->
<template>
  <div class="ScreenMiddlePage">
    <!-- <ThermodynamicSwitch></ThermodynamicSwitch> -->
    <!-- <component :is="activePage"></component> -->
  </div>
</template>

<script setup>
  import { computed, onMounted, ref } from 'vue'

  import useStore from '@/store'

  const { screen } = useStore()
  import { setComponents } from '@/utils'
  const modulesFiles = import.meta.glob('./Components/*/index.vue', { eager: true })
  setComponents(modulesFiles, getCurrentInstance())

  const activePage = computed(() => {
    return screen.activePage
  })

  const isMounted = ref(false)
  onMounted(() => {
    isMounted.value = true
  })
</script>
<style lang="scss" scoped>
  .ScreenMiddlePage {
    position: absolute;
    z-index: 11;
    width: 100%;
    height: 100%;
  }
</style>
