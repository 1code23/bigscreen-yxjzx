<template>
  <div class="bim-engine-parent" id="bim-engine-parent-box">
    <div id="BimEngineContainer"></div>
  </div>
</template>

<script setup lang="ts">
  import EngineController from './index'
  import { config } from '@/config'
  import lib from '@/utils/lib'
  const dictStore = lib.store().storeDictionary
  let viewer = null
  let _engineController: EngineController = null
  onMounted(async () => {
    const BimEngine = window.BimEngine

    // // BimEngine.setBaseUrl('../engine-sdk')
    // const serverUrl = 'http://192.168.30.188:8765'
    // BimEngine.setBaseUrl('/bigscreen-bh/engine-sdk')
    // // const serverUrl = 'http://192.168.10.124:16668'
    // const appId = 'de78fb0657664b7a994ccd3c35f00866'
    // const secret = '10e654196f25441c91bf7024bf271400'
    // const projectId = '3424de9674a449bb86e1802f91d97250'
    if (dictStore.configInfo?.serverUrl) {
      const { serverUrl, appId, secret, projectId, baseUrl } = dictStore.configInfo
      BimEngine.setBaseUrl(baseUrl)
      _engineController = new EngineController('BimEngineContainer', serverUrl, appId, secret, projectId)
      window._engineController = _engineController
      lib._engineController = _engineController
      await _engineController.openProj(projectId)
    }
  })

  defineExpose({
    viewer
  })
</script>

<style scoped lang="scss">
  .bim-engine-parent {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 10;

    // width: 3840px;
    // height: 2160px;
    width: $screen-width;
    height: $screen-height;
    #BimEngineContainer {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 1;
      display: block;
      width: 100%;
      height: 100%;
      font-family: sans-serif;
      font-size: 9pt;
      color: #eeeeee;
      border: none;
    }
  }
</style>
