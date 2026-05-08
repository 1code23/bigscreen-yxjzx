/*
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-06-04 15:52:47
 * @LastEditors: wangjialing wangjialing@suitbim.com
 * @LastEditTime: 2024-07-17 14:08:31
 * @FilePath: \bigscreen-yxjzx\src\utils\map.js
 * @Description:
 *
 */
import lib from '@/utils/lib'
import { mapStyleNew } from '@/utils/mapStyle'
// let mapvGLView = {}
class MyMap {
  static map // 地图实例
  static mapvGLView
  constructor(div) {
    if (div === undefined) return
    // this.map = new BMapGL.Map(div)
    this.map = new BMapGL.Map(div)
    this.map.centerAndZoom(new BMapGL.Point(121.473701, 31.249162), 14)
    this.map.enableScrollWheelZoom()
    this.map.setMapStyleV2({ styleJson: mapStyleNew })
    this.map.setDisplayOptions({
      indoor: false,
      building: false // 是否显示3D建筑物（仅支持WebGL方式渲染的地图）
    })

    this.mapvGLView = new mapvgl.View({ map: this.map })
  }

  /**
   * @description: 获取地图实例
   */
  getInstance() {
    return this.map
  }

  addOverlay(params) {
    this.map.addOverlay(params)
  }

  addOverlayList(params) {
    params.forEach((_) => {
      this.map.addOverlay(_)
    })
  }
  removeOverlay(params) {
    if (params) {
      this.map.removeOverlay(params)
    } else {
      this.map.clearOverlays()
    }
  }

  addMapvLayer(layer) {
    this.mapvGLView?.addLayer(layer)
  }

  removeMapvLayer(layer) {
    if (layer) {
      this.mapvGLView?.removeLayer(layer)
    } else {
      this.mapvGLView?.removeAllLayers()
    }
  }

  /**
   * @description:
   * @param {Object} options  -配置参数
   * @param {Number} [options.lng] -撒点经度
   * @param {Number} [options.lat] -撒点纬度
   * @param {Object} [options.markOption] -撒点配置
   * @param {Function} [options.clickFunction] -点击事件
   * @return {*}
   */
  addMarker(options) {
    if (options.lng === undefined || options.lat === undefined) {
      throw new Error('lng和lat不能为空')
    }
    const opt = {
      lng: null,
      lat: null,
      markOption: {}
    }

    const option = {
      ...opt,
      ...options
    }
    const pt = new BMapGL.Point(option.lng, option.lat)
    const marker = new BMapGL.Marker(pt, option.markOption)
    if (options.clickFunction && typeof options.clickFunction === 'function') {
      marker.addEventListener('click', (e) => options.clickFunction(e))
    }
    this.addOverlay(marker)
    return marker
  }
  // 画线
  setLineLayer({ listAll, type = 'coordinate', option = {}, callFunc = () => {} }) {
    const layerOptions = []
    listAll.forEach((data) => {
      if (data[type]) {
        layerOptions.push({
          geometry: {
            type: 'LineString',
            coordinates: JSON.parse(data.coordinate)[0]
          },
          color: data?.color,
          data
        })
      }
    })
    const options = Object.assign(
      {
        width: 10,
        antialias: true,
        lineJoin: 'bevel',
        color: '#3EFA96',
        enablePicked: true, // 是否启用点击事件
        onClick: (e) => {
          // 点击事件
          callFunc(e, layerOptions, layerProjects)
          // layerProjects.setData(layerOptions)
        }
      },
      option
    )
    const layerProjects = new mapvgl.LineLayer(options)

    this.addMapvLayer(layerProjects)
    layerProjects.setData(layerOptions)
    return layerProjects
  }
  // 聚合
  setClusterLayer({ listAll, type = 'coordinate', tag = null, icon, activeIcon, option = {}, callFunc = () => {} }) {
    const { storeScreenMapPoint } = lib.store()
    const iconOptions = []
    listAll.forEach((data) => {
      if (data[type]) {
        iconOptions.push({
          geometry: {
            type: 'Point',
            coordinates: JSON.parse(data.coordinate)
          },
          data: data,
          properties: {
            icon: data.icon || icon,
            noActive: data.icon || icon,
            active: data.activeIcon || activeIcon
          }
        })
      }
    })

    const options = Object.assign(
      {
        minSize: 200,
        maxSize: 300,
        clusterRadius: 150,
        showText: true,
        maxZoom: 19,
        minZoom: 4,
        renderOrder: 99,
        gradient: {
          0: 'rgba(54, 161, 255, 0.7)',
          1: 'rgba(54, 161, 255, 0.7)'
        },
        textOptions: {
          fontSize: 60,
          color: 'white',
          fontFaimily: 'YouSheBiaoTiHei',
          format: function (count) {
            return count
          }
        },
        enablePicked: true,
        onClick(e, event) {
          callFunc(e, event, iconOptions, clusterLayer)
        }
      },
      option
    )
    // 聚合
    const clusterLayer = new mapvgl.ClusterLayer(options)
    this.addMapvLayer(clusterLayer)
    clusterLayer.setData(iconOptions)

    if (tag) {
      // 存在标签 进行保存
      storeScreenMapPoint.saveOptions(tag, { layer: clusterLayer, options: iconOptions })
    }
    return clusterLayer
  }
  // 撒点
  setIconLayer({ listAll, type = 'coordinate', icon, option = {}, callFunc = () => {} }) {
    const iconOptions = []
    listAll.forEach((data) => {
      if (data[type]) {
        iconOptions.push({
          geometry: {
            type: 'Point',
            coordinates: JSON.parse(data[type])
          },
          data: data,
          properties: {
            icon: icon
          }
        })
      }
    })
    const options = Object.assign(
      {
        width: 40.21,
        height: 53,
        offset: [0, 0],
        opacity: 1,
        enablePicked: true, // 是否可以拾取
        renderOrder: 3,
        onClick: (e, event) => {
          callFunc(e, event, iconOptions, iconLayer)
        }
      },
      option
    )
    const iconLayer = new mapvgl.IconLayer(options)
    iconLayer.setData(iconOptions)
    this.addMapvLayer(iconLayer)
    return iconLayer
  }
  // 设置视角
  setFly({ arr, isClear = false }) {
    if (isClear) {
      this.map.centerAndZoom(new BMapGL.Point(121.473701, 31.249162), 14)
      return
    }
    this.map.centerAndZoom(new BMapGL.Point(arr[0], arr[1]), 18)
  }
}

export default MyMap
