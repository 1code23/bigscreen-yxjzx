<template>
  <span>
    <slot></slot>
  </span>
</template>
<script setup lang="ts">
  import lib from '@/utils/lib'
  interface LinerProps {
    onClick?: Function // 点击事件
    mouseover?: Function
    mouseout?: Function
    tag?: string // 图层tag
    layerData?: any
    imgUrl?: string
    width?: string
    height?: string
    options?: Object
    visible?: boolean
    createDOM: Function
  }

  const props = withDefaults(defineProps<LinerProps>(), {
    width: '41px',
    height: '56px',
    visible: true
  })

  // function createDOM(feature) {
  //   let img = document.createElement('img')
  //   img.style.height = feature?.height || props.height
  //   img.style.width = feature?.width || props.width
  //   img.src = feature?.imgUrl ? lib.utils.getAssetsFile(feature.imgUrl) : lib.utils.getAssetsFile(props.imgUrl)
  //   img.draggable = false
  //   return img
  // }
  let cusLayer = null
  onMounted(() => {
    cusLayer = new BMapGL.CustomHtmlLayer(props.createDOM, {
      enablePick: true,
      ...props.options
    })
    cusLayer.setData(props.layerData)
    if (props.onClick) {
      cusLayer.addEventListener('click', (e) => {
        props.onClick(e)
      })
    }
    if (props.mouseover) {
      cusLayer.addEventListener('mouseover', (e) => {
        props.mouseover(e)
      })
    }
    if (props.mouseout) {
      cusLayer.addEventListener('mouseout', (e) => {
        props.mouseout(e)
      })
    }
    lib.bmap.addCustomHtmlLayer(cusLayer, props.tag)
    if (!props.visible) {
      cusLayer && cusLayer.hide()
    }
  })
  watch(
    () => props.visible,
    (value) => {
      if (value) {
        cusLayer && cusLayer.show()
      } else {
        cusLayer && cusLayer.hide()
      }
    }
  )
  onUnmounted(() => {
    cusLayer && lib.bmap.removeLayer(cusLayer, props.tag)
    cusLayer && cusLayer.removeAllOverlays()
  })
</script>
<style></style>
