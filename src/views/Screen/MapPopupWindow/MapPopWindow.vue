<!--
 * @Description: 弹窗组件
 * @Autor: qian
 * @Date: 2023-06-19 17:07:00
 * @LastEditors: tianmengxue 3117180756@qq.com
 * @LastEditTime: 2025-12-22 15:04:22
-->
<template>
  <div :id="id" class="mappop-window-container" :class="{ 'pointer-events-none': !clickable }" v-drag="{ draggableClass }">
    <component :is="showComponent" :data="data" :id="id"></component>
  </div>
</template>

<script setup>
  // const modules = Object.assign({}, import.meta.glob('./components/**/*.vue', { eager: true }), import.meta.glob('./MapComponents/**/*.vue', { eager: true }))
  // const modules = Object.assign({}, import.meta.glob('../ScreenMiddlePage/Components/**/*.vue', { eager: true }))
  const modules = Object.assign({}, import.meta.glob('./Components/**/*.vue', { eager: true }))
  import { onUnmounted, shallowRef } from 'vue'
  import { provide } from 'vue'

  // import vDrag from '@Common/directives/drag/index.js'
  import vDrag from '@/directives/drag/index.js'
  // import useStore from '@/store'
  import { removeDialogById } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  // const { storeScreenPage } = useStore()

  const props = defineProps({
    componentName: {
      type: String,
      default: ''
    },
    left: {
      type: [String],
      default: null
    },
    top: {
      type: [String],
      default: null
    },
    right: {
      type: [String],
      default: null
    },
    bottom: {
      type: [String],
      default: null
    },
    id: {
      type: String,
      default: 'mappopwindow_' + Math.ceil(Math.random() * 1000000)
    },
    data: {
      type: Object,
      default: () => {}
    },
    closeFunc: {
      type: Function,
      default: null
    },
    tag: {
      type: String,
      default: ''
    },
    zIndex: {
      type: Number,
      default: 10
    },
    clickable: {
      type: Boolean,
      default: true
    },
    position: {
      type: String,
      default: 'absolute'
    },
    draggableClass: {
      type: String,
      default: 'popup-title'
    }
  })
  const showComponent = shallowRef('')

  if (props.componentName) {
    const componentPath = `./${props.tag == 'mapPoint' ? 'MapComponents' : props.tag == 'informationBoardPoint' ? 'InformationBoard' : 'Components'}/${
      props.componentName
    }${props.componentName.endsWith('.vue') ? '' : '/index.vue'}`
    const module = modules[componentPath]
    if (module) {
      showComponent.value = module.default
    } else {
      console.error(componentPath + '组件路径错误')
    }
  }

  const handleClose = () => {
    if (props.closeFunc) {
      props.closeFunc()
    }
    removeDialogById(props.id)
  }
  provide('handleClose', handleClose)

  onUnmounted(() => {})

  defineExpose({
    left: props.left,
    right: props.right
  })
</script>
<style lang="scss" scoped>
  .mappop-window-container {
    position: v-bind(position);
    inset: v-bind(top) v-bind(right) v-bind(bottom) v-bind(left);
    top: v-bind(top);
    left: v-bind(left);
    z-index: v-bind(zindex);
    overflow: visible;
  }
</style>
