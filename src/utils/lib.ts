/*
 * @Author: wangjialing wangjialing@suitbim.com
 * @Date: 2024-04-30 10:17:18
 * @LastEditors: wangmaofa 2399228184@qq.com
 * @LastEditTime: 2025-08-27 09:52:45
 * @FilePath: \bigscreen-yxjzx\src\utils\lib.ts
 * @Description:封装Hooks，Provide，Store等
 *
 */
import MyBMap from './bmap'
import MyMap from './map.js'
import * as api from '@/api/index.js'
import useStore from '@/store/index.js'
import * as enums from '@/utils/enum'
import { bus } from '@/utils/eventBus.js'
import * as utils from '@/utils/index.js'
import { provideTools } from '@/utils/provideMap.js'
import { BusEnum } from './bus'

export default {
  /**
   * @description: Pinia
   */
  store: () => useStore(),
  /**
   * @description: EventBus统一管理
   */
  bus,
  /**
   * @description: provide,inject统一管理
   */
  provideTools,
  /**
   * @description: 接口
   */
  api,
  /**
   * @description: 公用方法
   */
  utils,
  /**
   * @description: 百度地图实例
   */
  MyMap: new MyMap(),
  /**
   * @description: BMap实例，官方文档：https://yue1123.github.io/vue3-baidu-map-gl/
   */
  bmap: new MyBMap(),
  MyBMap: MyBMap,
  /**
   * @description: 枚举集合
   */
  enums,
  request: {
    /**
     * @description: 取消请求，传参：
     */
    cancelRequest: null,
    /**
     * @description: 取消所有请求
     */
    cancelAllRequests: null
  },
  busEnum: BusEnum
}
