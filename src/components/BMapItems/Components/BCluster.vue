<template>
  <span>
    <slot></slot>
  </span>
</template>

<script setup lang="ts">
  import lib from '@/utils/lib'
  interface ClusterProps {
    options?: any // 聚合属性 https://lbs.baidu.com/index.php?title=jspopularGL/guide/cluster
    layerData?: any // 如果传了layerData,则使用，否则直接用coordinates的值
    coordinates?: any // 经纬度数组
    onClick?: Function // 点击事件
    visible?: boolean
    mouseover?: Function
    mouseout?: Function
  }

  // const props=defineProps<ClusterProps>()
  const props = withDefaults(defineProps<ClusterProps>(), {
    coordinates: [],
    visible: true
  })
  let cluster = null
  onMounted(() => {
    if (props.options) {
      cluster = new Cluster.View(lib.bmap.getInstance(), props.options)
    } else {
      cluster = new Cluster.View(lib.bmap.getInstance())
    }

    if (props.layerData) {
      cluster.setData(props.layerData)
    } else {
      cluster.setData(
        props.coordinates.map((_) => {
          return {
            type: 'Feature',
            geometry: {
              type: 'Point',
              coordinates: _
            }
          }
        })
      )
    }
    if (props.onClick) {
      cluster.addEventListener(Cluster.ClusterEvent.CLICK, (e) => {
        props.onClick(e)
      })
    }
    if (props.mouseover) {
      cluster.addEventListener(Cluster.ClusterEvent.MOUSE_OVER, (e) => {
        props.mouseover(e)
      })
    }
    if (props.mouseout) {
      cluster.addEventListener(Cluster.ClusterEvent.MOUSE_OUT, (e) => {
        props.mouseout(e)
      })
    }
    if (!props.visible) {
      cluster && cluster.hide()
    }
  })
  watch(
    () => props.visible,
    (value) => {
      if (value) {
        cluster && cluster.show()
      } else {
        cluster && cluster.hide()
      }
    }
  )
  onUnmounted(() => {
    cluster && cluster.destroy()
    cluster = null
  })
</script>
