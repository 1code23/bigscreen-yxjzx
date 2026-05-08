<template>
  <div class="ScreenRight" id="ScreenRight" :class="[activePage]">
    <component :is="activePage"></component>
  </div>
</template>

<script setup>
  import { computed } from 'vue'

  import useStore from '@/store'

  const { screen } = useStore()
  import { setComponents } from '@/utils'
  const modulesFiles = import.meta.glob('./Components/*/index.vue', { eager: true })
  setComponents(modulesFiles, getCurrentInstance())
  const activePage = computed(() => {
    return screen.activePage
  })
</script>
<style lang="scss" scoped>
  .ScreenRight {
    z-index: 999;
    width: $screen-right-width;
    height: $screen-right-height;

    // padding: 0 48px;
    // padding: 64px 48px 0;
    padding: 20px 24px 0;
    margin-right: -860px;
    pointer-events: auto;
    background: linear-gradient(90deg, rgb(0 50 78 / 40%) 0%, #00324e 100%);
    border-radius: 0;
  }
</style>
