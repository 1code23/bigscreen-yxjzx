/*
 * @Author: wangmaofa 2399228184@qq.com
 * @Date: 2025-08-26 19:57:52
 * @LastEditors: wangmaofa 2399228184@qq.com
 * @LastEditTime: 2025-09-17 18:21:58
 * @FilePath: \bigscreen-yxjzx\src\utils\bus\index.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// 为兼容性保留的入口（将逐步迁移至 src/utils/bus）
export { bus } from './core.ts'
export { useBus } from './hooks/useBus.ts'
export type { RegisteredMethod, UseBusReturn } from './types'

export enum BusEnum {
  selectProject = 'selectProject',
  openAiChat = 'openAiChat',
  查询问题 = 'queryQuestion',
  openCoverProvince = 'openCoverProvince',
  模拟点击省市面层 = 'simulateClickProvinceLayer',
  三维地图打开基地 = 'openBase3D',
  三维地图打开基地视频 = 'openBaseVideo3D',
  三维地图关闭基地视频 = 'closeBaseVideo3D',
  三维地图基地撒点 = 'openBaseMarker',
  三维地图基地清除撒点 = 'closeBaseMarker',
  三维地图打开车辆 = 'openCar3D',
  三维地图关闭车辆 = 'closeCar3D',
  三维地图打开路网视频 = 'openVideo3D',
  三维地图打开所有路网视频 = 'openAllVideo3D',
  三维地图关闭路网视频 = 'closeVideo3D',
  三维地图关闭路网视频撒点 = 'closeVideoMarker',
  三维地图切换视角 = 'flytoModel',
  三维地图打开在线车辆 = 'openOnlineCar3D',
  三维地图关闭车辆撒点 = 'closeCarMarker',
  三维地图关闭弹框 = 'closeDialog',
  三维地图切换到2D地图 = 'switch2DMap',
  三维地图切换到3D地图 = 'switch3DMap',
  打开场景 = 'openScene',
  设置病害资产类型 = 'setDiseaseAssetType',
  下探并高亮病害 = 'drillDownAndHighlightDisease',
  模拟点击指定病害点 = 'simulateClickCustomDisease',
  关闭病害详情 = 'closeDiseaseDetails',
  隐藏机器人 = 'hideRobot',
  框选指定病害点 = 'simulateHighlightCustomDisease'
}
