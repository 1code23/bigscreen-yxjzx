import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
import { defineStore } from 'pinia'
const useScreenMapPoint = defineStore('screenMap-mapPoint', {
  state: () => ({
    mapPointObj: {}
  }),
  actions: {
    saveOptions(tag, options) {
      this.mapPointObj[tag] = options
    },
    getOptions(tag) {
      return this.mapPointObj[tag]
    },
    setActiveIcon({ tag, id, active }) {
      // 选中图标
      const obj = this.getOptions(tag)
      obj.options.map((item) => {
        if (active && item.data.id == id) {
          // item.properties.icon = item.properties.active
          createPopWindow(
            'DiseaseDetails',
            {
              tag: 'DiseaseDetails',
              left: '50px',
              top: '200px'
            },
            item.data
          )
        } else {
          removeDialog('DiseaseDetails')
          // item.properties.icon = item.properties.noActive
        }
      })
      obj.layer.setData(obj.options)
    }
  }
})

export default useScreenMapPoint
