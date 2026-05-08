import EngineController from '../index'
import { Element } from 'BimEngine'
const BimEngine = window.BimEngine

export const gotoViewportByName = (_this: EngineController, name: string, durationTime?: number) => {
  let duration = durationTime || 1
  const viewportList = _this.currentProject.getViewPositionInfoList()
  const viewport = viewportList.find((_) => _.name === name)
  if (viewport) {
    _this.viewer.camera.setViewToViewPosition(viewport.vp, duration)
  }
}
let currentPath = null
export const romaByName = (_this: EngineController, name: string) => {
  let pathList = _this.currentProject.getRoamPathList()
  pathList = BimEngine.pathManagerService.formatToClientData(pathList)
  currentPath = pathList.find((_) => _.name === name)
  if (currentPath) {
    const setViewFn = _this.getViewer().camera.setViewToViewPosition.bind(_this.getViewer().camera)
    currentPath.play(
      setViewFn,
      () => {
        console.log('播放结束！') // 除非这个地方调用了是停止播放
      },
      () => {
        console.log('播放中')
      },
      _this.viewer
    )
  }
}
export const romaStop = (_this: EngineController) => {
  // let pathList = _this.currentProject.getRoamPathList()
  // const pathObjList = BimEngine.pathManagerService.formatToClientData(pathList)
  // pathObjList.forEach((element) => {
  //   element.stop()
  // })
  // currentPath?.stop()
  currentPath?.pause(_this.viewer)
}

export const flyToBimId = async (_this: EngineController, bimId: string) => {
  // 获取bim信息
  const elements: Element[] = await _this.currentProject.queryElementByBimIds([bimId])
  console.log('elements:', elements)

  const model = elements[0]?.model
  if (model) {
    // 新增逻辑 开始  如果构件有绑定视口使用这个视口
    const element = elements[0]
    if (element) {
      const eleId = element.id
      // const viewPosition = model.getElementViewPosition(eleId)
      // if (viewPosition) {
      //   _this.viewer.camera.setViewToViewPosition(viewPosition, 0.6)
      //   return
      // }

      const extProp = model.mod.extraProperties
      if (extProp && extProp.modConstructorViewerOptions) {
        const viewPosition = extProp.modConstructorViewerOptions[eleId]
        if (viewPosition) {
          _this.viewer.camera.setViewToViewPosition(viewPosition, 0.6)
          return
        }
      }
    }
    // 新增逻辑 结束

    model.queryBoundingBoxByBimIdAry([bimId], (data) => {
      console.log(' --- box --- ', data)
      if (data.succData && data.succData.length > 0) {
        const boxAry = data.succData.map((d) => {
          return d.box
        })
        _this.viewer.camera.setViewToBox(boxAry[0], null, null, 0.6)

        _this.selectedModel?.deselect()
        _this.selectedModel = model
        model.select(elements[0].id)
        // _this.currentProject.isolate([elements[0].id])  //隔离构建
      }
    })
  }
}
export const flyToByGId = async (_this: EngineController, gId: string) => {
  const modAry = await _this.currentProject.queryModel()
  // modAry.some(async (modI, index) => {
  //   const res = await modI.queryBimInfoByCondition({
  //     compCondition: [{ conditionType: 'pty', operator: 'like', key: '构件编码', value: gId, valueType: 0 }],
  //     pageNo: 1,
  //     pageSize: 50
  //   })
  //   console.log(index, ' 精确查找结果 ', res)
  // })

  let bimInfo = null
  // 使用for..of 可以跳出循环和等待异步函数
  for (const modI of modAry) {
    const res = await modI.queryBimInfoByCondition({
      compCondition: [{ conditionType: 'pty', operator: 'like', key: '构件编码', value: gId, valueType: 0 }],
      pageNo: 1,
      pageSize: 50
    })
    // console.log('模糊查找结果', res)
    if (res && res.length > 0) {
      bimInfo = res[0]
      break
    }
  }
  if (bimInfo) {
    flyToBimId(_this, bimInfo.bimId)
  } else {
    console.log('未找到构件信息')
  }
}

export const cameraFollowCar = (_this: EngineController, vehicleId: string, enableFollow: boolean = true) => {
  if (vehicleId) {
    _this.viewer.setCameraFollow(enableFollow, vehicleId)
  }
}

export const gotoViewPortByPositionWC = (_this: EngineController, positionWC, radius: number = 10) => {
  const box = BimEngine.Box.fromBoundingSphere(positionWC, radius)
  _this.viewer.camera.setViewToBox(box)
}
