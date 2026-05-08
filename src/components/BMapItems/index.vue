<template>
  <span>
    <BMapItem v-for="(item, index) in list" :key="item.uniqueId || index" :map-type="item.mapType" v-bind="item"></BMapItem>
  </span>
</template>

<script setup lang="ts">
  import BMapItem from './Components/BMapItem.vue'

  import { type BMapItemsListProp } from './interface'

  defineOptions({
    name: 'BMapItems'
  })
  interface BMapItemsProp {
    list: Array<BMapItemsListProp> // 地图撒点类型
    [key: string]: any
  }
  const props = defineProps<BMapItemsProp>()
</script>

<style scoped></style>
