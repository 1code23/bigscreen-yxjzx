import { defineStore } from 'pinia'

const useCarAnimationStore = defineStore('screenMap-carAnimation', {
  state: () => ({
    pathData: [
      [103.928325462284931, 30.529904834112926],
      [103.931471657172068, 30.52909912214411]
    ],
    carMoving: null,
    option: {}
  }),
  actions: {
    // 加载或删除模型
    startVehicleAnimation() {
      const start = Cesium.JulianDate.now()
      // 全部动画结束时间(包括暂停时间)
      const end = Cesium.JulianDate.addSeconds(start, 10000, new Cesium.JulianDate())

      __Cesium.viewer.clock.startTime = start.clone()
      __Cesium.viewer.clock.stopTime = end.clone()
      __Cesium.viewer.clock.currentTime = start.clone()
      __Cesium.viewer.clock.clockRange = Cesium.ClockRange.CLAMPED
      __Cesium.viewer.clock.shouldAnimate = true

      this.option = {
        endTime: end,
        linePosition: Cesium.Cartesian3.fromDegreesArray(this.pathData.flat()),
        lineTime: [0, 1],
        model: './glb/CesiumMilkTruck.glb' // 模型
        // image: jiuyuanche,
        // multiplier: 1
      }
      this.carMoving = new ModelFollowingLine(__Cesium.viewer, this.option)
      this.carMoving.start()
    },
    closeVehicleAnimation() {
      if (this.carMoving) {
        this.carMoving.clear()
        // 清除图标
        this.carMoving.entity.position._property.removeSample(this.option.endTime, this.option.linePosition)
        this.carMoving = null
      }
    }
  }
})

export default useCarAnimationStore
