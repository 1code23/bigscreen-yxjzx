/*
 * @Author: wangjialing wangjialing@suitbim.com
 * @Date: 2024-03-27 14:49:29
 * @LastEditors: wangjialing wangjialing@suitbim.com
 * @LastEditTime: 2024-04-26 14:31:07
 * @FilePath: \bigscreen-pddd\src\utils\eventBus.js
 * @Description:
 *
 */
import { useEventBus } from '@vueuse/core'

/**
 * @description: EventBus统一管理
 */
export const bus = {
  /**
   * @description: 牵引评估情报板
   */
  tractionPanel: useEventBus('tractionPanel'),
  /**
   * @description: 缩略图传给大屏
   */
  busToBigscreen: useEventBus('thumbnailToBigscreen'),
  busToBigscreenStructure: useEventBus('thumbnailToBigscreenStructures'),
  /**
   * @description: 雷视一体机
   */
  busRadar: useEventBus('radar'),
  /**
   * @description: 虚拟情报板
   */
  busVirtualPanel: useEventBus('virtualPanel'),
  /**
   * @description: 事件热力图
   */
  busEventHotMap: useEventBus('EventHotMap'),
  /**
   * @description: 大屏传给缩略图
   */
  busToThumbnail: useEventBus('bigscreenToThumbnail'),
  /**
   * @description: 作业管控
   */
  busJobControl: useEventBus('jobControl'),
  /**
   * @description: 病害追踪
   */
  busDefectTrack: useEventBus('defectTrack'),
  /**
   * @description: 更新缩略图某个类
   */
  busThumbnailRefreshOneType: useEventBus('thumbnailRefresh')
}
