export type BMapItemType =
  | 'BCircle'
  | 'BLabel'
  | 'BMarker'
  | 'BMarker3d'
  | 'BPolyline'
  | 'BPolygon'
  | 'BBezierCurve'
  | 'BInfoWindow'
  | 'BPrism'
  | 'BGroundOverlay'
  | 'BMapMask'
  | 'BControl'
  | 'BCityList'
  | 'BNavigation3d'
  | 'BCopyright'
  | 'BScale'
  | 'BZoom'
  | 'BLocation'
  | 'BPanoramaControl'
  | 'BContextMenu'
export interface MapDisplayOptions {
  /**
   * 是否显示地图上的地点标识
   */
  poi?: boolean
  /**
   * 是否显示室内图
   */
  indoor?: boolean
  /**
   * 是否显示地图上的地点标识文字
   */
  poiText?: boolean
  /**
   * 是否显示地图上的地点标识图标
   */
  poiIcon?: boolean
  /**
   * 是否显示覆盖物
   */
  overlay?: boolean
  /**
   * 是否显示叠加图层，地球模式暂不支持
   */
  layer?: boolean
  /**
   * 是否显示3D建筑物（仅支持WebGL方式渲染的地图）
   */
  building?: boolean
  /**
   * 是否显示路网（只对卫星图和地球模式有效）
   */
  street?: boolean
  /**
   * 天空颜色
   */
  skyColors?: [string, string]
}
export type BMapItemsListProp = {
  mapType: BMapItemType // 地图撒点类型
  [key: string]: any
}
