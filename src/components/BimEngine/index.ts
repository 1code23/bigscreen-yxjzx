import { OverlayOp } from './interface/index'
import { playCrushAnimation, stopCrushAnimation } from './src/animation'
import { cameraFollowCar, flyToBimId, flyToByGId, gotoViewportByName, gotoViewPortByPositionWC, romaByName, romaStop } from './src/camera'
import { enableClickToFollow, getAllGid, setDLCarFollow, setDLRoadLineVisible, setUeResouseVisible, startTrafficStreamDL } from './src/models'
import { addBillboard, addCzml, addHtml, clearCzml, removeCzmlByTagstr } from './src/overlay'
import lib from '@/utils/lib'
import type { Model, PickObject, Project, Vector3, Viewer } from 'BimEngine'

const BimEngine = window.BimEngine
class EngineController {
  viewer: Viewer = null
  currentProject: Project = null
  overlayList = {
    billboard: [],
    czmlList: [] // 存放使用addCzml添加的标签
  }
  selectedModel: Model = null
  markCollection = null
  inputListener = null

  constructor(container: string, serverUrl: string, appId: string, secret: string, projectId: string) {
    if (container && serverUrl && appId && secret) {
      this.viewer = new BimEngine.Viewer({
        container: container,
        baseUrl: serverUrl,
        appId: appId,
        secret: secret,
        // 开启UE
        useUE: true,
        openId: projectId,
        openType: 'project'
      })
      this.viewer.setPanRotateApplyType(BimEngine.ControlApplyType.LEFT_MOUSE_BTN, BimEngine.ControlApplyType.RIGHT_MOUSE_BTN)

      localStorage.setItem('fixResolution', '')
      window._viewer = this.viewer
    }
  }

  openProj = async (projId) => {
    await this.viewer.Init()

    setTimeout(() => {
      if (useUe) {
        // this.viewer.viewer.ueViewer.setResolution(2560, 720, true)
        // this.viewer.viewer.ueViewer.setResolution(3840, 1080, true)
        // this.viewer.viewer.ueViewer.setResolution(4096, 1152, true)
        this.viewer.viewer.ueViewer.setResolution(3840, 2160, true)
        // this.viewer.viewer.ueViewer.setResolution(7680, 2160, true)
        localStorage.setItem('fixResolution', 'true')
      }
    }, 2000)

    this.currentProject = await this.viewer.queryProject(projId)
    await this.currentProject.open()
    if (this.currentProject.viewPosition) {
      this.viewer.camera.setViewToViewPosition(this.currentProject.viewPosition)
    } else {
      this.viewer.camera.setViewToProject(this.currentProject)
    }

    // this.inputListener = new BimEngine.InputMap(this.viewer)
    // this.inputListener.setInput(BimEngine.InputType.LEFT_CLICK, async (windowPosition) => {
    //   const pickObj: PickObject = await this.viewer?.pickAdaptor(windowPosition)
    //   if (pickObj) {
    //     console.log('pickObj:', pickObj, pickObj.model?.mod?.packet)

    //     if (pickObj.model.type === BimEngine.ModelType.BIM) {
    //       // this.selectedModel?.deselect()
    //       // this.selectedModel = pickObj.model
    //       // pickObj.model.select(pickObj.id)
    //       // const res = await pickObj.model.queryElement(pickObj.id)
    //       // console.log('模糊查找结果', res)
    //     } else if (pickObj.model.type === BimEngine.ModelType.TAG) {
    //       // 使用ModTagInstance撒的点
    //       const czmlJson = pickObj.model.mod.packet
    //       if (czmlJson?.length === 2) {
    //         const tagCzml = czmlJson[1]
    //         tagCzml?.onClick?.(windowPosition, pickObj.model.mod)
    //       }
    //     }

    //     const overlayOp: OverlayOp = pickObj.model.mod.packet
    //     overlayOp?.onClick?.()
    //   }
    // })
  }

  /* 获取viewer */
  getViewer() {
    return this.viewer
  }
  // #region 撒点
  /**
   * 添加撒点
   */
  async addBillboard(option: OverlayOp) {
    this.#initMarkCollectionEditor()
    const billboard = await addBillboard(this, option)
    return billboard
  }

  /** 通过经纬度撒点，放html */
  addHtml(log, lat, height, html, czml?: any) {
    return addHtml(this, log, lat, height, html, czml)
  }

  /**
   * 根据经纬度撒点
   * @param log 经度
   * @param lat 纬度
   * @param height 高度
   * @param czml Cesium配置语言格式
   * @param tagStr
   * @returns
   */
  addCzml(log, lat, height, czml, tagStr) {
    return addCzml(this, log, lat, height, czml, tagStr)
  }

  /** 根据标签名清除通过AddCzml添加的标签*/
  removeCzmlByTagstr(tagStr: string) {
    removeCzmlByTagstr(this, tagStr)
  }

  /** 清除所有使用czml撒的点 */
  clearCzml() {
    clearCzml(this)
  }

  // #endregion
  /**
   * 移除撒点
   */
  async removeBillboard() {
    this.#initMarkCollectionEditor()
    this.overlayList.billboard.forEach((item) => {
      this.markCollection.remove(item)
    })
  }

  #initMarkCollectionEditor() {
    if (this.markCollection === null) {
      this.markCollection = new BimEngine.MarkCollectionEditor(this.viewer, this.currentProject)
    }
  }

  /**
   * 当前世界坐标系点转wgs84（gps）经纬度
   */
  worldToGeo(position: Vector3) {
    return this.currentProject.worldToGeo(position)
  }

  /** wgs84 (gps) 经纬度坐标转当前世界坐标系点 */
  geoToWorld(longitude: number, latitude: number, height: number) {
    return this.currentProject.geoToWorld(longitude, latitude, height)
  }

  // #region camera相关
  /**
   * 根据实施的视口名称跳转视口
   * @param name 视口名称
   * @param durationTime 动画持续时间，单位秒
   */
  gotoViewportByName(name: string, durationTime?: number) {
    gotoViewportByName(this, name, durationTime)
  }
  /**
   * 根据实施的漫游名称进行路径漫游
   * @param name 漫游名称
   */
  romaByName(name: string) {
    romaByName(this, name)
  }

  /**
   * 停止漫游
   * @param name 漫游名称
   */
  romaStop() {
    romaStop(this)
  }
  /** 根据bimid跳转到对应视口 */
  flyToBimId(bimid: string) {
    return flyToBimId(this, bimid)
  }
  /** 根据构建Id跳转到对应视口 */
  flyToByGId(gid: string) {
    return flyToByGId(this, gid)
  }
  /** 根据deviceId跳转到对应视口 */

  cameraFollowCar(vehicleId: string, enableFollow: boolean = true) {
    cameraFollowCar(this, vehicleId, enableFollow)
  }

  /**
   * 相机飞到某个位置
   * @param positionWC 获取到的世界坐标位置
   * @param radius 控制相机远近  越大越远
   */
  gotoViewPortByPositionWC(positionWC, radius: number = 10) {
    gotoViewPortByPositionWC(this, positionWC, radius)
  }
  // #endregion

  /** ue模式下设置白模的显示隐藏 */
  setUeResouseVisible(isShow: boolean, IdAry: Array<string>) {
    setUeResouseVisible(this, isShow, IdAry)
  }

  /** ue模式下车辆仿真时，开启车辆是否可以点击 */
  enableClickToFollow(enable: boolean) {
    enableClickToFollow(this, enable)
  }
  /** 开启车辆仿真 */
  startTrafficStreamDL(enable: boolean) {
    startTrafficStreamDL(this, enable)
  }
  /**
   * 大连路隧道开启车辆跟随，plate为空时，停止跟随
   * @param _this EngineController
   * @param plate 车牌号 为空或者不写就是取消跟随
   * @param camereRelativeUp 相机相对车辆插入点的高度
   * @param cameraRelativeBack 相机相对车辆插入点的后退距离
   * @param cameraAngle 相机的角度 0 水平视角 1 俯视视角
   */
  setDLCarFollow(plate: string, cameraRelativeUp: number = 3, cameraRelativeBack: number = 6, cameraAngle: number = 0.5) {
    setDLCarFollow(this, plate, cameraRelativeUp, cameraRelativeBack, cameraAngle)
  }
  /**
   * 道路线 默认开启道路显示，程序启动后不要立即调用本命令(简单起见)
   * @param _this EngineController
   * @param enableRoads  true 开启 false 关闭道路线
   * @param color 道路线颜色 默认[1，0，0，1]
   * @param radius 道路线半径 默认 1.1
   */

  setDLRoadLineVisible(enableRoads: boolean, color: number[] = [1, 0, 0, 1], radius: number = 1.1) {
    setDLRoadLineVisible(this, enableRoads, color, radius)
  }

  /** 播放车辆碰撞动画 */
  playCrushAnimation() {
    playCrushAnimation(this)
  }

  /** 停止车辆碰撞动画 */
  stopCrushAnimation() {
    stopCrushAnimation(this)
  }

  /** 获取所有构件Id */
  getAllGid() {
    return getAllGid(this)
  }
}

export default EngineController
