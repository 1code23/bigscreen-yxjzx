import { markRaw } from 'vue'

import { defineStore } from 'pinia'

const useScreenPageStore = defineStore('screenMap-bimrunShow', {
  state: () => ({
    projectIds: [367623287],
    sceneIds: [],
    sceneIdData: {
      管道: {
        scenIds: [367623288, 367623289, 367623290],
        quadtreeManager: null
      },
      道路: {
        scenIds: [367624019, 367624092, 367624396, 367624443, 367624887, 367627836],
        quadtreeManager: null
      }
    }
  }),
  actions: {
    // 加载或删除模型
    setBimrunShow(type, show = true) {
      if (this.sceneIdData[type].quadtreeManager) {
        __Cesium.viewer.scene.primitives.remove(this.sceneIdData[type].quadtreeManager)
        this.sceneIdData[type].quadtreeManager = null
      }
      if (show) {
        // 加载模型
        const options = {
          serverHost: import.meta.env.VITE_BIM_URL,
          projectIds: this.projectIds,
          sceneIds: this.sceneIdData[type].scenIds
        }
        this.sceneIdData[type].quadtreeManager = markRaw(__Cesium.viewer.scene.primitives.add(new Cesium.BimrunQuadtreeManager(options)))
      }
    },
    removeAll() {
      for (const key in this.sceneIdData) {
        const item = this.sceneIdData[key]
        if (item.quadtreeManager) {
          __Cesium.viewer.scene.primitives.remove(item.quadtreeManager)
          item.quadtreeManager = null
        }
      }
    }
  }
})

export default useScreenPageStore
