import { getGidByDeviceId } from '@/assets/data/data'

import EngineController from '../index'
import { Element } from 'BimEngine'
const BimEngine = window.BimEngine

/** 隐藏UE资源，'1'为标线  '2'为白模，'3'为地形 */
export const setUeResouseVisible = (_this: EngineController, isShow: boolean, IdAry: Array<string>) => {
  if (_this.viewer && _this.viewer.isUseUE) {
    const ueResourceIdAry = IdAry
    _this.viewer.ueViewer.setVisibilityByActorNameAry(ueResourceIdAry, isShow)
  }
}

export const getAllGid = async (_this: EngineController) => {
  const modelAry = await _this.currentProject.queryModel([BimEngine.ModelType.BIM])
  console.log(' modelAry --- ', modelAry)
  let strAry = []
  for (let i = 0; i < modelAry.length; i++) {
    const mod = modelAry[i]
    const res = await mod.queryBimInfoByCondition({
      compCondition: [{ conditionType: 'pty', operator: '!=', key: '构件编码', value: '', valueType: 0 }],
      pageNo: 1,
      pageSize: 50
    })
    if (res.length > 0) {
      let indexIdAry = []
      res.forEach((item) => {
        indexIdAry.push(item.index)
      })
      const compInfo = await mod.queryElementByIndex(indexIdAry)
      console.log('compInfo', compInfo)
      if (compInfo.length > 0) {
        compInfo.forEach((item) => {
          if (item.bimProperties && item.bimProperties['构件编码']) {
            strAry.push(item.bimProperties['构件编码'].value)
          }
        })
      }
    }
  }
  console.log(' 构建编码列表 ', strAry)
  return strAry
}

/** 是否开启车辆孪生  */
export const enableClickToFollow = (_this: EngineController, enable: boolean) => {
  _this.viewer.ueViewer.enableClickToFollow(enable)
}

/**大连路隧道开启车辆仿真 */
export const startTrafficStreamDL = (_this: EngineController, enable: boolean) => {
  _this.viewer.ueViewer.startTrafficStreamDL(enable, false)
}
/**
 * 大连路隧道开启车辆跟随，plate为空时，停止跟随
 * @param _this EngineController
 * @param plate 车牌号 为空或者不写就是取消跟随
 * @param camereRelativeUp 相机相对车辆插入点的高度
 * @param cameraRelativeBack 相机相对车辆插入点的后退距离
 * @param cameraAngle 相机的角度 0 水平视角 1 俯视视角
 */
export const setDLCarFollow = (_this: EngineController, plate: string, camereRelativeUp = 3, cameraRelativeBack = 6, cameraAngle = 0.5) => {
  _this.viewer.ueViewer.setDLCarFollow(plate, camereRelativeUp, cameraRelativeBack, cameraAngle)
}

/**
 * 道路线 默认开启道路显示，程序启动后不要立即调用本命令(简单起见)
 * @param _this EngineController
 * @param enableRoads  true 开启 false 关闭道路线
 * @param color 道路线颜色 默认[1，0，0，1]
 * @param radius 道路线半径 默认 1.1
 */
export const setDLRoadLineVisible = (_this: EngineController, enableRoads: boolean, color = [1, 0, 0, 1], radius = 1.1) => {
  _this.viewer.ueViewer.setDLRoadLineVisible(enableRoads, color, radius)
}
