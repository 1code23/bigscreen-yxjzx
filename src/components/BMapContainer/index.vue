<template>
  <BMap ref="refBMap" :center="center" :zoom="zoom" :enable-scroll-wheel-zoom="enableScrollWheelZoom" :display-options="displayOptions" v-bind="$attrs">
    <span>
      <BMapItems :list="overlayList"></BMapItems>
      <slot></slot>
    </span>
  </BMap>
</template>

<script setup lang="ts">
  import BMapItems from '@/components/BMapItems/index.vue'

  import { type BMapItemsListProp, type MapDisplayOptions } from '@/components/BMapItems/interface'
  defineOptions({
    name: 'BMapContainer'
  })

  interface BMapContainerProp {
    overlayList?: Array<BMapItemsListProp> // 地图撒点类型
    center?: string | { lng: number; lat: number } // 地图中心点
    zoom?: number // 地图缩放级别
    enableScrollWheelZoom?: boolean // 允许地图可被鼠标滚轮缩放
    displayOptions?: MapDisplayOptions // 自定义地图属性
    [key: string]: any
  }
  const props = withDefaults(defineProps<BMapContainerProp>(), {
    center: '上海市',
    zoom: 12,
    loadingBgColor: '#00223a',
    enableScrollWheelZoom: true,
    displayOptions: {
      indoor: false,
      poiText: false,
      poiIcon: false,
      building: false
    }
  })
  const refBMap = ref(null)

  defineExpose({
    bmap: refBMap
  })
</script>

<style lang="scss" scoped></style>
