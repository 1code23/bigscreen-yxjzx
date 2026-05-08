/*
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-06-04 15:52:47
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-03-21 17:42:20
 * @FilePath: \bigscreen-yxjzx\src\utils\bmap.ts
 * @Description:
 *
 */
import { reactive } from 'vue'

import { type BMapItemsListProp } from '@/components/BMapItems/interface'
import lib from '@/utils/lib'
import _lodash from 'lodash'
import { v4 as uuidv4 } from 'uuid'

class MyBMap {
  static refBMap: any
  static map: any // 地图实例
  static defaultCenter: any = { lng: 121.49917, lat: 31.23482 }
  static defaultZoom: Number = 14
  // static overlayList: any = reactive([]) // 覆盖物列表
  static state: any = reactive({
    overlayList: []
  })
  static layerMap = new Map()
  constructor(refObj) {
    if (refObj === undefined) return
    MyBMap.refBMap = refObj
    MyBMap.layerMap.clear()
  }

  /**
   * @description: 获取地图实例
   */
  getInstance() {
    if (MyBMap.map === undefined) {
      MyBMap.map = MyBMap.refBMap?.value?.bmap?.getMapInstance()
    }
    return MyBMap.map
  }

  /**
   * @description: 添加覆盖物，可传List,可传官方例子中的属性https://yue1123.github.io/vue3-baidu-map-gl/    可以在对象中增加"tag"属性，增加后可以使用removeByTag方法删除
   * 自定义覆盖物如：BLiner等，查看@/components/BMapItems/Components中的定义
   */
  add(item) {
    if (_lodash.isArray(item)) {
      // MyBMap.state.overlayList = MyBMap.state.overlayList.concat(item)
      item.forEach((_item) => {
        if (_item.uniqueId === undefined) _item.uniqueId = uuidv4()

        MyBMap.state.overlayList.push(_item)
      })
    } else {
      if (item.uniqueId === undefined) item.uniqueId = uuidv4()
      MyBMap.state.overlayList.push(item)
    }
  }
  isShowLayer(tag, visible = true) {
    MyBMap.state.overlayList.forEach((_) => {
      if (_.tag === tag) {
        _.visible = visible
      }
    })
  }
  /**
   * @description: 去除覆盖物
   */
  remove(item) {
    if (_lodash.isArray(item)) {
      item.forEach((_item) => {
        _lodash.remove(MyBMap.state.overlayList, (_) => _lodash.isEqual(_, _item))
      })
    } else {
      _lodash.remove(MyBMap.state.overlayList, (_) => _lodash.isEqual(_, item))
    }
  }

  /**
   * @description: 如果指定了tag，则清除的时候可以使用tag清
   */
  removeByTag(tag) {
    // _lodash.remove(MyBMap.state.overlayList, (_) => _.tag === tag)
    // debugger
    // MyBMap.state.overlayList = MyBMap.state.overlayList.filter((_) => _.tag !== tag)
    _lodash.remove(MyBMap.state.overlayList, (_) => _.tag === tag)
    MyBMap.layerMap.delete(tag)
  }

  addOverlay(params) {
    this.getInstance()
    MyBMap.map.addOverlay(params)
  }

  addLayer(layer, tag) {
    this.getInstance()
    MyBMap.map.addNormalLayer(layer)
    if (tag) {
      // MARK: 如果有tag值，则保存到Map()中
      MyBMap.layerMap.set(tag, layer)
    }
  }
  addCustomHtmlLayer(layer, tag) {
    this.getInstance()
    MyBMap.map.addCustomHtmlLayer(layer)
    if (tag) {
      // MARK: 如果有tag值，则保存到Map()中
      MyBMap.layerMap.set(tag, layer)
    }
  }

  removeLayer(layer, tag) {
    this.getInstance()
    MyBMap.map.removeNormalLayer(layer)
    // MyBMap.map.removeOverlay(layer)
    if (tag) {
      MyBMap.layerMap.delete(tag)
    }
  }
  /** 根据Tag获取图层layer */
  getLayerByTag(tag) {
    return MyBMap.layerMap.get(tag)
  }
  /** 根据Tag隐藏图层 */
  hideLayerByTag(tag) {
    const layer = this.getLayerByTag(tag)
    layer.setVisible(false)
  }
  /** 根据Tag显示图层 */
  showLayerByTag(tag) {
    const layer = this.getLayerByTag(tag)
    layer.setVisible(true)
  }

  addOverlayList(params) {
    this.getInstance()
    params.forEach((_) => {
      MyBMap.map.addOverlay(_)
    })
  }
  removeOverlay(params) {
    this.getInstance()
    if (params) {
      MyBMap.map.removeOverlay(params)
    } else {
      MyBMap.map.clearOverlays()
    }
  }
  /**
   * @description: 飞到指定经纬度
   * @param {Number} lng -经度
   * @param {Number} lat -纬度
   * @param {Number} zoom - 缩放层级，不传则不缩放
   */
  flyTo(lng, lat, zoom) {
    MyBMap.map.flyTo(new BMapGL.Point(lng, lat), zoom)
  }

  getItemByUniqueId(uniqueId) {
    return MyBMap.state.overlayList.find((_) => _.uniqueId === uniqueId)
  }
}

export default MyBMap
