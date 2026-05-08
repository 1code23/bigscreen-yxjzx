import { ref } from 'vue'
import moment from 'moment'
import { useIntervalFn } from '@vueuse/core'

import CarPoint from '@/assets/MapIcon/carPoint.png'
import PersonPoint from '@/assets/MapIcon/personPoint.png'
import CarInspect from '@/assets/MapImg/MapPoint/carInspect.png'
import JueRoad from '@/assets/MapImg/MapPoint/JueRoad.png' // 掘路施工撒点图标
// import DiseaseIcon from '@/assets/MapImg/MapPoint/DiseaseIcon.png'
import PersonInspect from '@/assets/MapImg/MapPoint/personInspect.png'
import UnVehicle from '@/assets/MapImg/MapPoint/unVehicle.png' // 非机动车巡检撒点图标
import InspectionLine from '@/assets/ScreenMiddle/OverviewPage/inspectionLine.png'

import Carmqtt from './carmqtt.js'
// import { gcj02tobd09, wgs84tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
import { gcj02tobd09, wgs84tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
import lib from '@/utils/lib.ts'
import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
// #region 设备撒点
// 根据获取工单详情 打开弹框
const inspectionPlanByDeviceCode = (item, e, type) => {
  createPopWindow(
    'PlanDetail',
    {
      left: e.pixel.x - 832 + 'px',
      top: e.pixel.y - 152 + 'px',
      tag: 'PlanDetail',
      zIndex: 0,
      closeFunc: () => {
        // 显示路格
        // lib.bmap.showLayerByTag(lib.enums.TagEnum.ProjectLine)
        clearEquipmentPoint()
        resumeIntervalEquipment5000()
      }
    },
    {
      type,
      item
    }
  )
}
// 撒设备点
export const setEquipmentPoint = ({ list, icon, tag, lon = 'longitude', lat = 'latitude', type = '巡检车辆' }) => {
  // equipmentPoint({ list, icon, tag, lon, lat, type })
  if (!list.length) return
  const evaluateLineData = {
    type: 'FeatureCollection',
    features: list.map((item) => {
      const arr = gcj02tobd09(item[lon], item[lat])
      return {
        type: 'Feature',
        geometry: {
          type: 'Point',
          coordinates: arr
        },
        properties: {
          item: item,
          imgUrl: icon === 'wrjPoint' ? `MapIcon/carPoint2.png` : `MapIcon/${icon}.gif`
        }
      }
    })
  }
  lib.bmap.add({
    mapType: 'BPointGif',
    visible: lib.store().storeScreenOverView.equipmentisVisible && lib.store().storeScreenOverView.allPagePointVisible,
    tag,
    layerData: evaluateLineData,
    width: icon === 'wrjPoint' ? '100px' : '62px',
    height: icon === 'wrjPoint' ? '50px' : '80px',
    click: (e) => {
      equipmentCLick(e.target.properties.item, e, type)
    }
  })
}
// 设备 点击事件
const equipmentCLick = (item, e, type) => {
  closePopClear()
  removeDialog('PlanDetail')
  removeDialog('CarVideoPop')
  inspectionPlanByDeviceCode(item, e, type)
  if( type == '无人机' ){
    // 打开视频弹窗
    createPopWindow(
      'CarVideoPop',
      {
        left: e.pixel.x - 132 + 'px',
        top: e.pixel.y - 152 + 'px',
        tag: 'CarVideoPop',
        closeFunc: () => {
        }
      },
      {
        item: item
      }
    )
  }
}
// 清除所有设备撒点
export const clearEquipmentPoint = () => {
  closePopClear() // 清除关联病害撒点 和 巡检线路
  clearEquipment()
}
// 清除设备撒点不含关联信息
const clearEquipment = () => {
  lib.bmap.removeByTag('carPoint') // 清除车辆撒点
  lib.bmap.removeByTag('PersonPoint') // 清除人员撒点
  lib.bmap.removeByTag('wrjPoint') // 清除无人机撒点
}
// 获取设备最新位置
export const initLatestData = () => {
  const params = {
    projectId: lib.store().screen.projectId,
    startDate: lib.store().screen.process.isRecall ? `${lib.store().screen.process.dateTime} 00:00:00` : moment().format('YYYY-MM-DD 00:00:00'),
    endDate: lib.store().screen.process.isRecall ? lib.store().screen.process.nowDateTime : moment().format('YYYY-MM-DD 23:59:59')
  }
  lib.api.overViewPageApi.initLatestData(params).then((res) => {
    clearEquipment()
    if (res.success) {
      // if (lib.store().screen.process.isRecall) {
        // 回溯用接口返回的车
        const qlhxjsb = res.result.filter((item) => item.relationType == 'qlhxjsb') // 车
        qlhxjsb && setEquipmentPoint({ list: qlhxjsb, icon: 'carPoint', tag: 'carPoint', type: '巡检车辆' })
      // }

      const rydwk = res.result.filter((item) => item.relationType == 'rydwk') // 人
      rydwk && setEquipmentPoint({ list: rydwk, icon: 'personPoint', tag: 'PersonPoint', type: '巡检人员' })

      const wrj = res.result.filter((item) => item.relationType == 'wrj') // 无人机
      wrj && setEquipmentPoint({ list: wrj, icon: 'wrjPoint', tag: 'wrjPoint', type: '无人机' })
    }
  })
}
// #endregion 设备撒点

// #region 当天病害撒点
let controller = null
export const setDiseaseList = (allList) => {
  let list = allList.filter((item) => JSON.parse(item.coordinate).length > 0)

  // 调试：只撒点 diseaseSource 为 "znjc_fjdcd" 的病害点
  // list = list.filter(item => item.diseaseSource === 'znjc_fjdcd')
  // console.log('useOverView - 过滤后只显示 znjc_fjdcd 的病害点:', list)

  if (!list.length) return

  const points = list.map((data, index) => {
    const coordinate = JSON.parse(data.coordinate)
    const bd = gcj02tobd09(coordinate[0] * 1, coordinate[1] * 1)

    // 根据 diseaseSource 选择图标
    const imageUrlMap = {
      rgxj: PersonInspect,
      znjc_fjdcd: UnVehicle
    }
    let icon = imageUrlMap[data.diseaseSource] || CarInspect

    return {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: bd
      },
      properties: {
        id: data.id,
        data,
        index,
        imgUrl: icon
      }
    }
  })
  lib.bmap.add({
    mapType: 'BCluster',
    tag: lib.enums.TagEnum.diseasePointOverView,
    visible: lib.store().storeScreenOverView.diseaseIsVisible && lib.store().storeScreenOverView.allPagePointVisible,
    layerData: points,
    options: {
      clusterMinPoints: 2,
      clusterMaxZoom: 16,
      clusterRadius: 120,
      updateRealTime: true,
      fitViewOnClick: true,
      waitTime: 2000,
      renderClusterStyle: {
        type: Cluster.ClusterRender.DOM,
        inject: (props) => {
          let div = document.createElement('div')
          // div.innerHTML = `
          //   <div class="ripple-container">
          //     <div class="circle">${props.pointCount}</div>
          //     <div class="ripple"></div>
          //     <div class="ripple"></div>
          //     <div class="ripple"></div>
          //   </div>
          //   `
          div.innerHTML = `<div class="ripple-container">
            <div class="${props.pointCount < 10 ? 'green' : props.pointCount < 100 ? 'orange' : 'red'}">${props.pointCount}</div>
          </div>`
          return div
        }
      },
      renderSingleStyle: {
        type: Cluster.ClusterRender.DOM,
        inject: (value) => {
          let div = document.createElement('div')
          div.innerHTML = `<div class="${value.index == 0 || value.data.isSelected ? 'fade-blink' : ''}" style="position:absolute;border:left:-28px;top:-85px;">
              <img src='${value.imgUrl}' style="width: auto;height: auto;"/>
            </div>`
          return div
        }
      }
    },
    mouseover: (e) => {
      removeDialog('DiseasePop', e)
      const data = e.properties?.data
      createPopWindow(
        'DiseasePop',
        {
          left: e.pixel[0] - 800 + 'px',
          top: e.pixel[1] - 200 + 'px',
          tag: 'DiseasePop',
          closeFunc: () => {}
        },
        data
      )
    },
    mouseout: (e) => {
      removeDialog('DiseasePop')
    }
    // onClick: (e) => {
    //   removeDialog('DiseaseDetails') // 清除病害详情弹窗
    //   removeDialog('UnVehicleDiseaseDetails') // 清除非机动车病害详情弹窗
    //   const properties = e.target && e.target.properties
    //   const data = properties && properties.data
    //   if (!data) {
    //     console.warn('点击的点没有病害数据', e)
    //     return
    //   }
    //   // if (data.diseaseSource == 'rgjc') {
    //     data.isNewApi = true
    //     createPopWindow(
    //       'DiseaseDetails', // DiseaseDetailsNotSent 未派单 DiseaseDetailsSend 派单
    //       {
    //         tag: 'DiseaseDetails',
    //         left: '50px',
    //         top: '200px',
    //         zIndex: 99999
    //       },
    //       data
    //     )
    //   // } else if (data.diseaseSource == 'znjc_fjdcd') {
    //   //   createPopWindow(
    //   //     'UnVehicleDiseaseDetails',
    //   //     {
    //   //       tag: 'UnVehicleDiseaseDetails',
    //   //       left: '50px',
    //   //       top: '200px',
    //   //       zIndex: 99999
    //   //     },
    //   //     { id: data.id }
    //   //   )
    //   // }
    // }
  })
}
// 清除当天病害撒点
export const clearDiseaseList = () => {
  // 隐藏概览默认病害
  lib.bmap.removeByTag('diseasePointOverView')
}
// #endregion 当天病害撒点

// #region 掘路施工撒点
export const setJueRoadPoints = (list) => {
  if (!list || !list.length) {
    console.log('list为空或长度为0，退出撒点')
    return
  }

  const points = list.map((data, index) => {
    // 假设接口返回的坐标字段是 coordinate，如果是其他字段需要调整
    let coordinates = []
    if (data.coordinate) {
      coordinates = JSON.parse(data.coordinate)
    } else if (data.longitude && data.latitude) {
      coordinates = [data.longitude, data.latitude]
    } else {
      return null
    }

    const bd = gcj02tobd09(coordinates[0] * 1, coordinates[1] * 1)

    return {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: bd
      },
      properties: {
        id: data.id,
        data,
        index,
        imgUrl: JueRoad
      }
    }
  }).filter(Boolean) // 过滤掉无效的点

  if (!points.length) {
    return
  }

  lib.bmap.add({
    mapType: 'BCluster',
    tag: 'jueRoadPoints',
    visible: lib.store().storeScreenOverView.allPagePointVisible,
    layerData: points,
    options: {
      clusterMinPoints: 2,
      clusterMaxZoom: 16,
      clusterRadius: 120,
      updateRealTime: true,
      fitViewOnClick: true,
      waitTime: 2000,
      renderClusterStyle: {
        type: Cluster.ClusterRender.DOM,
        inject: (props) => {
          let div = document.createElement('div')
          div.innerHTML = `<div class="ripple-container">
            <div class="${props.pointCount < 10 ? 'green' : props.pointCount < 100 ? 'orange' : 'red'}">${props.pointCount}</div>
          </div>`
          return div
        }
      },
      renderSingleStyle: {
        type: Cluster.ClusterRender.DOM,
        inject: (value) => {
          let div = document.createElement('div')
          div.innerHTML = `<div style="position:absolute;border:left:-28px;top:-85px;">
              <img src='${value.imgUrl}' style="width: auto;height: auto;"/>
            </div>`
          return div
        }
      }
    },
    mouseover: (e) => {
      console.log('掘路施工点鼠标悬停:', e)
      removeDialog('JueRoadPop', e)
      const data = e.properties?.data
      createPopWindow(
        'JueRoadPop',
        {
          left: e.pixel[0] - 800 + 'px',
          top: e.pixel[1] - 200 + 'px',
          tag: 'JueRoadPop',
          closeFunc: () => {}
        },
        data
      )
    },
    mouseout: (e) => {
      console.log('掘路施工点鼠标移出:', e)
      removeDialog('JueRoadPop')
    },
    onClick: (e) => {
      console.log('掘路施工点点击:', e)
      removeDialog('JueRoadDetails')
      const properties = e.target && e.target.properties
      const data = properties && properties.data
      if (!data) {
        console.warn('点击的点没有掘路施工数据', e)
        return
      }
      createPopWindow(
        'JueRoadDetails',
        {
          tag: 'JueRoadDetails',
          left: '50px',
          top: '200px',
          zIndex: 99999
        },
        data
      )
    }
  })

  console.log('=== setJueRoadPoints 执行完成 ===')
}

// 清除掘路施工撒点
export const clearJueRoadPoints = () => {
  console.log('=== clearJueRoadPoints 开始执行 ===')
  lib.bmap.removeByTag('jueRoadPoints')
  console.log('=== clearJueRoadPoints 执行完成 ===')
}
// #endregion 掘路施工撒点

// #region 点击设备清除关联信息
const closePopClear = () => {
  lib.bmap.removeByTag('diseasePointOverViewLink') // 清除关联的病害撒点
  lib.bmap.removeByTag('trackLine') // 清除巡检线路
  lib.bmap.removeByTag('historyList') // 清除历史轨迹
}
// #endregion 点击设备清除关联信息

// #region 设备撒点五秒调用一次
export const intervalEquipment5000 = () => {
  const { pause, resume } = useIntervalFn(
    () => {
      initLatestData() // 设备撒点最新位置
    },
    30000,
    { immediateCallback: true }
  )
  lib.store().screen.pauseEquipment = pause
  lib.store().screen.resumeEquipment = resume
}
export const pauseIntervalEquipment5000 = () => {
  lib.store().screen.pauseEquipment && lib.store().screen.pauseEquipment()
}
export const resumeIntervalEquipment5000 = () => {
  lib.store().screen.resumeEquipment && lib.store().screen.resumeEquipment()
}
// #endregion 设备撒点五秒调用一次

// #region 车辆mqtt
let qlhxjsbList = []
// const carPointMqtt = new Carmqtt('aiot-test')
const carPointMqtt = new Carmqtt(import.meta.env.VITE_MQTT_CAR)
const initMqttCar = () => {
  carPointMqtt.init()
  carPointMqtt.link()
  carPointMqtt.get((value) => {
    const res = JSON.parse(value)
    const resData = { ...res.data, longitude: res.data?.location[0], latitude: res.data?.location[1] }
    const index = qlhxjsbList.find((item) => item.plateno == resData.plateno)
    if (index == undefined) {
      qlhxjsbList.push(resData)
    } else {
      qlhxjsbList = lib.utils.replaceObjectsBy(qlhxjsbList, [resData], 'plateno')
    }
    lib.bmap.removeByTag('carPoint') // 清除车辆撒点
    setEquipmentPoint({ list: qlhxjsbList, icon: 'carPoint', tag: 'carPoint', type: '巡检车辆' })
  })
}
// #endregion 车辆mqtt
export const useOverView = () => {
  watch(
    () => lib.store().screen.process.isRecall,
    (value) => {
      if (value) {
        lib.bmap.removeByTag('carPoint') // 清除车辆撒点
        lib.bmap.removeByTag('wrjPoint')
        carPointMqtt.over()
      } else {
        // initMqttCar() //注释Mqtt车辆撒点
      }
    },
    {
      immediate: true
    }
  )
  watch(
    () => lib.store().screen.projectId,
    () => {
      removeDialog('PlanDetail')
    }
  )
  watch(
    () => lib.store().screen.activePage,
    (value) => {
      console.log('当前页面: 概览/病害/评价', value)
      // OverviewPage: 概览 / DiseasePage: 病害 / EvaluatePage: 评价
      if (value !== 'OverviewPage') {
        removeDialog('UnVehicleDiseaseDetails') // 清除非机动车病害详情弹窗
        removeDialog('JueRoadDetails') // 清除掘路施工详情弹窗
      }
    }
  )

  return {
    // initLatestData, // 设备撒点接口
    // setDiseaseList,
    // clearDiseaseList,
    // clearEquipmentPoint, // 清除所有设备撒点
    // setEquipmentPoint, // 设置所有设备撒点
    // intervalEquipment5000,
    // pauseIntervalEquipment5000,
    // resumeIntervalEquipment5000
  }
}
