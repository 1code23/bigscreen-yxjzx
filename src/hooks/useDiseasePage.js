import moment from 'moment'

import DiseaseIcon1 from '@/assets/MapImg/MapPoint/DiseaseIcon1Legend.png'
import DiseaseIcon2 from '@/assets/MapImg/MapPoint/DiseaseIcon2Legend.png'
import DiseaseIcon3 from '@/assets/MapImg/MapPoint/DiseaseIcon3Legend.png'
import DiseaseIcon from '@/assets/MapImg/MapPoint/DiseaseIconNoneLegend.png'

import { useBus } from '@/utils/bus'
// import { gcj02tobd09, wgs84tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
import { gcj02tobd09, wgs84tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
import lib from '@/utils/lib.ts'
import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
const { registerMethod, callMethod } = useBus()
export let objRoad = ref({})
// const isVisible = ref(false)

const structureDiseaseList = ref([]) // 道路
const roadDiseaseList = ref([]) // 路格
const allList = ref([]) // 全部（用于筛选/监听）
export const fullDiseaseList = ref([]) // 全量病害数据，避免二次请求
let controller = null
export const getDiseaseList = async (paramsValue = {}) => {
  controller && cancelApi()
  controller = new AbortController()
  const { signal } = controller
  const params = {
    params: {
      projectId: lib.store().screen.projectId,
      // leaf: true,
      oriDiseaseTypeLevelName: lib.store().storeScreenDiseasePageStore.level,
      // checkStatus: true,
      assetStandardConfigId: lib.store().storeScreenDiseasePageStore.formDataTop.assetStandardConfigId,
      assetTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.assetTypeId,
      professionType: 'sz',
      // diseaseTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeId,
      diseaseTypeids: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeids,
      startDate: `${lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[0]}-01 00:00:00`,
      endDate: moment(lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[1]).endOf('month').format('YYYY-MM-DD 23:59:59'),
      statusList: lib.store().storeScreenDiseasePageStore.diseaseParams.statusList,
      screeRepairStatus: lib.store().storeScreenDiseasePageStore.diseaseParams.screeRepairStatus,
      structureId: lib.store().storeScreenDiseasePageStore.diseaseParams.structureId, // 病害或者路格的id
      typeCode: lib.store().storeScreenDiseasePageStore.typeCode,
      // 病害来源，无人机 wrj，巡检车包含两个(znjc,znjc_fjdcd)，人工检查 rgjc
      diseaseSourceList: lib.store().storeScreenDiseasePageStore.diseaseParams.diseaseSourceList
    }
  }
  Object.assign(params.params, paramsValue)
  await lib.api.diseaseApi.bigScreeDiseaseList(params, signal).then((response) => {
    // 检查请求是否已被取消，如果已取消则不执行后续操作
    if (signal.aborted) {
      console.log('病害请求已被取消，跳过撒点操作')
      return
    }
    
    lib.bmap.removeByTag(lib.enums.TagEnum.DiseasePoints)
    if (response.success) {
      // 再次检查请求是否已被取消（可能在处理响应期间被取消）
      if (signal.aborted) {
        console.log('病害请求在处理响应时被取消，跳过撒点操作')
        return
      }
      
      let list = response.result.list
      if (list.length) {
        allList.value = [
          {
            coordinate: list[0].coordinate,
            count: list.length
          }
        ]
        fullDiseaseList.value = list
      } else {
        allList.value = []
        fullDiseaseList.value = []
      }

      // 在撒点前再次检查当前页面状态，确保只在病害页撒点
      if (lib.store().screen.activePage !== 'DiseasePage') {
        console.log('当前不在病害页，跳过撒点操作')
        return
      }
      
      setPointDisease(list)
    }
  }).catch((error) => {
    // 如果是取消错误，静默处理
    if (error.name === 'AbortError' || error.message === '请求已被取消') {
      console.log('病害请求已被取消')
      return
    }
    // 其他错误正常抛出
    throw error
  })
}
export const cancelApi = () => {
  if (!controller) return
  controller.abort()
  controller = null
}
const setPointDisease = (list, level) => {
  // 在撒点前检查当前页面状态，确保只在病害页撒点
  if (lib.store().screen.activePage !== 'DiseasePage') {
    console.log('setPointDisease: 当前不在病害页，跳过撒点操作')
    return
  }
  
  const points = list.map((data) => {
    const coordinate = JSON.parse(data.coordinate)
    const bd = gcj02tobd09(coordinate[0] * 1, coordinate[1] * 1)

    // 新增标识: 是否有关联病害
    const relationStatus = data.relationRepeatDisease === true ? 'RELATED' : 'NOT_RELATED'
    const tooltipText = `是否有关联病害: ${data.relationRepeatDisease ? '是' : '否'}`

    return {
      type: 'Feature',
      properties: {
        structureName: data.structureName,
        assetType: data.assetType,
        level: data.level,
        // id: data.id,
        oriDiseaseTypeLevelName: data.oriDiseaseTypeLevelName,
        relationStatus: relationStatus,
        tooltip: tooltipText,
        data
      },
      geometry: {
        type: 'Point',
        coordinates: bd
      }
    }
  })

  // 在调用 lib.bmap.add 之前再次检查页面状态
  if (lib.store().screen.activePage !== 'DiseasePage') {
    console.log('setPointDisease: 在调用 lib.bmap.add 前检查，当前不在病害页，跳过撒点操作')
    return
  }

  lib.bmap.add({
    mapType: 'BCluster',
    tag: lib.enums.TagEnum.DiseasePoints,
    options: {
      clusterMinPoints: 2,
      clusterMaxZoom: 19,
      clusterRadius: 120,
      updateRealTime: false,
      fitViewOnClick: true,
      waitTime: 2000,
      renderClusterStyle: {
        type: Cluster.ClusterRender.DOM,
        inject: (props) => {
          let div = document.createElement('div')
          // div.innerHTML = `
          // <div class="ripple-container">
          //   <div class="circle">${props.pointCount}</div>
          //   <div class="ripple"></div>
          //   <div class="ripple"></div>
          //   <div class="ripple"></div>
          // </div>
          // `
          div.innerHTML = `<div class="ripple-container">
            <div class="${props.pointCount < 10 ? 'green' : props.pointCount < 100 ? 'orange' : 'red'}">${props.pointCount}</div>
          </div>`
          return div
        }
      },
      renderSingleStyle: {
        type: Cluster.ClusterRender.DOM,
        inject: (props) => {
          const { data } = props

          // 1. 撒点图标
          const mainIcon = data.oriDiseaseTypeLevelName === '轻' ? DiseaseIcon1
                           : data.oriDiseaseTypeLevelName === '中' ? DiseaseIcon2
                           : data.oriDiseaseTypeLevelName === '重' ? DiseaseIcon3
                           : DiseaseIcon

          // 2. 确定状态圆点的颜色和提示
          const hasRelation = data.relationRepeatDisease === true
          const dotColor = hasRelation ? '#fee940' : '#6bfe64'
          // const dotTooltip = `是否有关联病害: ${hasRelation ? '是' : '否'}`;
          const dotTooltip = `有关联病害`

          // 3. 构建DOM结构
          const container = document.createElement('div')
          // 容器必须有相对定位，作为子元素的定位基准
          container.style.position = 'relative'
          container.style.width = '65px' // 调整图标宽度以匹配原始视觉大小
          container.style.height = '54px' // 调整图标高度以匹配原始视觉大小
          container.style.cursor = 'pointer'

          container.innerHTML = `
            <img src="${mainIcon}" style="width: 100%; height: 100%;" />
            ${hasRelation ? `
              <div title="${dotTooltip}" style="
                position: absolute;
                top: -10px;
                right: -10px;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background-color: ${dotColor};
                border: 1px solid #fff;
                box-shadow: 0 0 5px rgba(0,0,0,0.5);
              "></div>
            ` : ''}
          `
          return container
        }
      }
    },
    layerData: points,
    onClick: (e) => {
      console.log('点击', e)
      removeDialog('DiseaseDetails')
      if (!e.isCluster) {
        const { data } = e.properties
        createPopWindow(
          'DiseaseDetails', // DiseaseDetailsNotSent 未派单 DiseaseDetailsSend 派单
          {
            tag: 'DiseaseDetails',
            left: '350px',
            top: '240px',
            zIndex: 99999
          },
          data
        )
      }
    }
  })
}
export const useDiseasePage = () => {
  const arrParams = [
    () => lib.store().storeScreenDiseasePageStore.formDataTop,
    () => lib.store().storeScreenDiseasePageStore.diseaseParams,
    () => lib.store().storeScreenDiseasePageStore.level,
    () => lib.store().storeScreenDiseasePageStore.typeCode
  ]
  watch(
    arrParams,
    async () => {
      await nextTick()
      await getDiseaseList()
    },
    {
      deep: true
    }
  )
  watch(
    () => lib.store().screen.activePage,
    (value) => {
      if (value !== 'DiseasePage') {
        cancelApi()
        // 清除病害撒点
        lib.bmap.removeByTag(lib.enums.TagEnum.DiseasePoints)
      }
    }
  )
}
/**
 * 地图下探到指定坐标点（事件驱动·极简版）
 * - 不做逐层下探与固定延时
 * - 仅调用 flyTo 到目标缩放，并在 moveend 设一次中心
 */
const flyToPoint = (map, point, targetZoom = 20) => {
  if (!map || !point) return
  try {
    const hasFlyTo = typeof map.flyTo === 'function'
    const hasSetCenter = typeof map.setCenter === 'function'
    const hasSetZoom = typeof map.setZoom === 'function'
    const hasGetMaxZoom = typeof map.getMaxZoom === 'function'
    const desiredZoom = hasGetMaxZoom ? map.getMaxZoom() : targetZoom

    if (hasFlyTo) {
      map.flyTo(point, desiredZoom)
      // 事件驱动：移动结束后校正一次中心
      try {
        const handler = () => {
          try { hasSetCenter && map.setCenter(point) } catch (_) {}
          try { map.removeEventListener && map.removeEventListener('moveend', handler) } catch (_) {}
        }
        map.addEventListener && map.addEventListener('moveend', handler)
      } catch (_) {}
      return
    }

    // 兜底：若不支持 flyTo，则直接设置中心与缩放
    hasSetCenter && map.setCenter(point)
    hasSetZoom && map.setZoom(desiredZoom)
  } catch (_) {}
}

/**
 * 获取指定病害点数据
 */
const getCustomDisease = () => {
  const list = fullDiseaseList.value || []
  return list.find((item) => item.id == 37335) || list.find((item) => item.dispatch)// 指定病害点
}

/**
 * 模拟点击指定病害点（简化版）
 */
const simulateClickCustomDisease = async () => {
  try {
    const customDisease = getCustomDisease()
    if (!customDisease?.coordinate) return

    const coordinate = JSON.parse(customDisease.coordinate)
    const bd = gcj02tobd09(coordinate[0] * 1, coordinate[1] * 1)

    const BPoint = window.BMapGL?.Point || window.BMap?.Point
    if (!BPoint) return
    const point = new BPoint(bd[0], bd[1])

    const map = lib.bmap?.map || lib.bmap?.getInstance?.() || lib.MyBMap?.map
    if (map) {
      await flyToPoint(map, point)
    }
  // 仅定位，不在此处打开弹窗；弹窗在"病害点右侧流程"步骤触发
  } catch (error) {
    // silently ignore
  }
}

// 关闭病害详情弹窗
const closeDiseaseDetails = () => {
  removeDialog('DiseaseDetails')
}

// 注册方法到事件总线
registerMethod(lib.busEnum.模拟点击指定病害点, simulateClickCustomDisease)
registerMethod(lib.busEnum.关闭病害详情, closeDiseaseDetails)

// 仅打开指定病害点的详情弹窗（不进行地图定位/缩放）
const simulateHighlightCustomDisease = async () => {
  try {
    const customDisease = getCustomDisease()
    if (!customDisease) return

    removeDialog('DiseaseDetails')
    createPopWindow(
      'DiseaseDetails',
      { tag: 'DiseaseDetails', left: '50px', top: '200px', zIndex: 99999 },
      customDisease
    )
  } catch (_) {}
}
registerMethod(lib.busEnum.框选指定病害点, simulateHighlightCustomDisease)
