<template>
  <span>
    <slot></slot>
  </span>
</template>

<script setup lang="ts">
  import lib from '@/utils/lib'
  interface LinerProps {
    options?: any // liner属性
    layerData?: any // 如果传了layerData,则使用，否则直接用coordinates的值
    coordinates?: Array<any> // 标准的geo数组
    onClick?: Function // 点击事件
    mousemove?: Function
    onLeave?: Function
    tag?: string // 图层tag
  }

  const props = withDefaults(defineProps<LinerProps>(), {
    options: {
      enablePicked: true,
      autoSelect: false,
      style: {
        borderColor: 'rgba(27, 142, 236, .6)',
        borderWeight: 2,
        strokeWeight: 3,
        strokeColor: '#3EFA96'
      }
    }
  })
  let layerLine = null
  onMounted(() => {
    layerLine = new BMapGL.LineLayer(props.options)
    if (props.layerData) {
      layerLine.setData(props.layerData)
    } else {
      layerLine.setData({
        type: 'FeatureCollection',
        features: [
          {
            type: 'Feature',
            properties: {
              name: 'line1'
            },
            geometry: {
              type: 'LineString',
              coordinates: props.coordinates
            }
          }
        ]
      })
    }

    if (props.onClick) {
      layerLine.addEventListener('click', (e) => {
        if (e.value.dataIndex !== -1 && e.value.dataItem) {
          props.onClick(e)
        }
      })
    }
    if (props.mousemove) {
      const mouseMoveItem = ref(null)
      layerLine.addEventListener('mousemove', (e) => {
        if (e.value.dataIndex !== -1 && e.value.dataItem) {
          mouseMoveItem.value = e.value.dataItem
          props.mousemove(e)
        } else {
          if (mouseMoveItem.value) {
            props.onLeave()
          }
          mouseMoveItem.value = null
        }
      })
    }

    lib.bmap.addLayer(layerLine, props.tag)
  })
  onUnmounted(() => {
    layerLine && lib.bmap.removeLayer(layerLine)
  })
</script>
