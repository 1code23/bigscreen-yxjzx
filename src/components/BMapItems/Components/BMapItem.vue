<template>
  <component :is="mapType" v-bind="attributes" v-on="funs"></component>
</template>

<script setup lang="ts">
  import BCluster from './BCluster.vue'
  import BLiner from './BLiner.vue'
  import BPointGif from './BPointGif.vue'
  import BPointHtml from './BPointHtml.vue'

  import { type BMapItemsListProp } from '../interface'
  defineOptions({
    name: 'BMapItems',
    components: { BLiner, BCluster, BPointGif, BPointHtml }
  })
  const attrs = useAttrs()

  // interface BMapItemProp {
  //   data: BMapItemsListProp // 地图撒点类型
  // }
  const props = defineProps<BMapItemsListProp>()
  const attributes = computed(() => {
    return Object.entries(attrs).reduce((acc, [key, value]) => {
      if (typeof value !== 'function') {
        acc[key] = value
      }
      return acc
    }, {})
  })

  const funs = computed(() => {
    return Object.entries(attrs).reduce((acc, [key, value]) => {
      if (typeof value === 'function') {
        acc[key] = value
      }
      return acc
    }, {})
  })
</script>

<style scoped></style>
