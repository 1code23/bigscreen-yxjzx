<template>
  <div class="plan-detail-pop">
    <PopTitle>工单详情</PopTitle>
    <el-scrollbar style="height: 1200px">
      <div class="body-con">
        <RowItem title="工单名称:" :text="detailValue?.name || '--'"></RowItem>
        <RowItem title="路线名称:" :text="detailValue?.inspectionRoadName || '--'"></RowItem>
        <RowItem
          title="计划起止时间:"
          :text="`${detailValue?.planStartDate ? moment(detailValue.planStartDate).format('YYYY-MM-DD HH:mm:ss') : '--'}~${
            detailValue?.planEndDate ? moment(detailValue.planEndDate).format('YYYY-MM-DD HH:mm:ss') : '--'
          }`"></RowItem>
        <RowItem
          title="实际起止时间:"
          :text="`${detailValue?.realStartDate ? moment(detailValue.realStartDate).format('YYYY-MM-DD HH:mm:ss') : '--'}~${
            detailValue?.realEndDate ? moment(detailValue.realEndDate).format('YYYY-MM-DD HH:mm:ss') : '--'
          }`"></RowItem>
        <RowItem title="巡检车辆:" v-if="detailValue?.inspectionType !='wrj'" :text="detailValue?.carPlate || '--'"></RowItem>
        <RowItem title="巡检设备:" :text="detailValue?.deviceName || '--'"></RowItem>
        <RowItem title="巡检人员:" :text="detailValue?.inspectUserName || '--'"></RowItem>
        <RowItem title="计划里程:" :text="detailValue?.length ? (detailValue.length / 1000).toFixed(2) + 'KM' : '--'"></RowItem>
        <RowItem title="有效里程:" :text="detailValue?.effectiveLength ? (detailValue.effectiveLength / 1000).toFixed(2) + 'KM' : '--'"></RowItem>
        <RowItem title="覆盖率:" :text="detailValue?.inspectionRoadCoverageRate !== undefined && detailValue?.inspectionRoadCoverageRate !== null ? detailValue.inspectionRoadCoverageRate + '%' : '--'"></RowItem>

        <!-- <RowItem title="巡检类型:" :text="lib.utils.getNameByCode(detailValue?.inspectionType, 'jhb_xjlx') || '--'"></RowItem>
        <RowItem title="封闭类型:" :text="lib.utils.getNameByCode(detailValue?.closeType, 'jhb_fblx') || '--'"></RowItem>
        <RowItem title="作业类型:" :text="lib.utils.getNameByCode(detailValue?.workType, 'jhb_zylx') || '--'"></RowItem>
        <RowItem title="巡检路线:" :text="detailValue?.inspectionRoadName"></RowItem>
        <RowItem title="巡检设备:" :text="detailValue?.deviceNames"></RowItem> -->
        <div class="bottom-video" v-if="props.data?.type == '巡检车辆'">
          <video src="@/assets/newVideo.mp4" width="100%" height="100%" controls="controls"></video>
        </div>
      </div>
    </el-scrollbar>
  </div>
</template>

<script setup>
  import { onMounted, onUnmounted, reactive, ref } from 'vue'
  import moment from 'moment'

  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'

  import GreenPoint from '@/assets/images/greenPoint.png'
  import CarInspect from '@/assets/MapImg/MapPoint/carInspect.png'
  // import DiseaseIcon from '@/assets/MapImg/MapPoint/DiseaseIcon.png'
  import PersonInspect from '@/assets/MapImg/MapPoint/personInspect.png'
  import UnVehicle from '@/assets/MapImg/MapPoint/unVehicle.png' // 非机动车巡检撒点图标

  // import VioletDiseaseIcon from '@/assets/MapImg/MapPoint/violetDiseaseIcon.png'
  import { clearEquipmentPoint, pauseIntervalEquipment5000, setEquipmentPoint, useOverView } from '@/hooks/useOverView.js'
  // import { gcj02tobd09, wgs84tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
  import { gcj02tobd09, wgs84tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
  import lib from '@/utils/lib'
  import listCarTrack from '@/utils/沪BTJ118.json'
  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  import { ElScrollbar } from 'element-plus'
  import WrjStatusIcon from '@/assets/ScreenMiddle/OverviewPage/wrj.png'
  // const { clearEquipmentPoint, setEquipmentPoint, pauseIntervalEquipment5000 } = useOverView()
  const props = defineProps({
    data: {
      type: Object,
      default: () => {}
    }
  })
  const detailValue = ref(null)
  // 计划线最后一个点、轨迹点第一个点（百度坐标），用于根据工单状态撒点
  let lastPlanPoint = null
  let firstHistoryPoint = null
  // 执行中（zxz）状态下，按时间进度逐个绘制轨迹点的定时器和数据
  let progressiveTimer = null
  let progressiveHistoryPoints = []
  let progressiveRealStartDate = null
  // 路段 高德转百度
  const transitionBaidu = (list) => {
    list.forEach((_) => {
      if (_.coordinate) {
        let arr = JSON.parse(_.coordinate)[0]
        let arrBaidu = []
        arr.map((item) => {
          arrBaidu.push(gcj02tobd09(item[0], item[1]))
        })
        _.coordinate = JSON.stringify([arrBaidu])
      }
    })
    return list
  }

  // 设置轨迹
  const bigScreenPlanById = (item, type) => {
    let params = {}

    if (type == '今日作业情况') {
      params = {
        inspectionPlanId: item.id || ''
      }
    } else if (item?.plateno) {
      params = {
        carPlate: item.plateno,
        projectId: lib.store().screen.projectId
      }
    } else {
      params = {
        // deviceCode: item.deviceCode || item.deviceResourceCode,
        // startDate: moment().format('YYYY-MM-DD 00:00:00'),
        // endDate: moment().format('YYYY-MM-DD 23:59:59')
        inspectionPlanId: item.id || '',
        startDate: lib.store().screen.process.isRecall ? `${lib.store().screen.process.dateTime} 00:00:00` : moment().format('YYYY-MM-DD 00:00:00'),
        endDate: lib.store().screen.process.isRecall ? lib.store().screen.process.nowDateTime : moment().format('YYYY-MM-DD 23:59:59')
      }
      if (item.relationType == 'qlhxjsb') {
        // 车
        params.deviceCode = item.relationCode
      } else if (item.rydwk == 'rydwk') {
        // 人
        params.deviceCode = item.deviceCode
      }
    }
    // const params = {
    //   startDate: '2023-11-13 00:00:00',
    //   endDate: '2024-11-25 23:59:59',
    //   carPlate: '沪BTJ118',
    //   projectId: 58
    // }
    // 每次请求前重置状态点坐标和执行中动画，避免使用上一次的残留数据
    lastPlanPoint = null
    firstHistoryPoint = null
    stopProgressiveHistoryPoints && stopProgressiveHistoryPoints()

    lib.api.overViewPageApi[item.relationType == 'qlhxjsb' ? 'inspectionPlanByDeviceCode' : 'bigScreenPlanById'](params).then(async (res) => {
      if (res.success) {
        detailValue.value = res.result
        pauseIntervalEquipment5000() // 停止倒计时
        // clearEquipmentPoint() // 清除设备点
        if (!Object.keys(res.result).length) return

        // const carList = res.result.deviceList.filter((item) => item.deviceTypeCode == 'qlhxjsb')
        // const personList = res.result.deviceList.filter((item) => item.deviceTypeCode == 'rydwk')
        // const carList = res.result?.carList || []
        // const personList = res.result.deviceList.filter((item) => item.deviceTypeCode == 'rydwk')
        // 调用 getHistoryLocation 获取设备轨迹
        let historyPoints = null
        if (res.result.realStartDate) {
          // 执行中（zxz）且为无人机工单：轨迹点按时间进度逐个绘制
          if (res.result.status === 'zxz' && res.result.inspectionType === 'wrj') {
            historyPoints = await getHistoryLocation(res.result, { drawAll: false })
            if (historyPoints && historyPoints.length > 0) {
              startProgressiveHistoryPoints(historyPoints, res.result.realStartDate)
            }
          } else {
            // 其他状态：一次性绘制全部轨迹点
            historyPoints = await getHistoryLocation(res.result, { drawAll: true })
          }
        }
        // 设置巡检路线
        setLine(res.result, type)
        // 如果是 wrj 类型且没有 structureResourceList，使用历史轨迹点绘制路线
        if (res.result?.inspectionType === 'wrj' && (!res.result?.structureResourceList || res.result.structureResourceList.length === 0) && historyPoints && historyPoints.length > 0) {
          setLineByHistoryPoints(historyPoints)
        }
        // 根据工单状态撒点（已完成/已取消）
        addStatusPointByOrderStatus(res.result)
        getOriDiseaseListApi(res.result.id) // 关联病害撒点
        // 工单开始了再撒设备点
        // if (res.result?.status == 'zxz' || res.result?.status == 'ywc') {
        //   setEquipmentPoint({ list: carList, icon: 'carPoint', tag: 'carPoint', type: '巡检车辆' })
        //   setEquipmentPoint({ list: personList, icon: 'personPoint', tag: 'PersonPoint', type: '巡检人员' })
        // }
      }
    })
  }

  // 设置巡检路线
  const setLine = (res, type) => {
    // 如果有 structureResourceList，使用它绘制路线
    if (res?.structureResourceList && res.structureResourceList.length > 0) {
      const structureResourceList = transitionBaidu(res.structureResourceList)
      // 轨迹 描线
      const evaluateLineData = {
        type: 'FeatureCollection',
        features: []
      }
      // wrj 场景下后端可能返回“单点坐标列表”（每条 coordinate 只有 1 个点），需要拼成一条折线才会显示
      const singlePointLine = []
      structureResourceList.forEach((item) => {
        // 安全检查：只有当 coordinate 存在且解析后有内容时才添加
        if (item.coordinate) {
          try {
            const coords = JSON.parse(item.coordinate)[0]
            if (!coords || coords.length === 0) return

            // 只有 1 个点的 LineString 不会渲染：收集起来，最后拼接成一条线
            if (coords.length === 1 && Array.isArray(coords[0]) && coords[0].length >= 2) {
              singlePointLine.push(coords[0])
              return
            }

            // 正常线段：至少 2 个点才绘制
            if (coords.length >= 2) {
              evaluateLineData.features.push({
                type: 'Feature',
                properties: {
                  name: 'inspectLine'
                },
                geometry: {
                  type: 'LineString',
                  coordinates: coords
                }
              })
            }
          } catch (e) {
            console.error('解析坐标失败:', item.coordinate, e)
          }
        }
      })

      // 拼接单点轨迹成一条折线
      if (singlePointLine.length >= 2) {
        evaluateLineData.features.unshift({
          type: 'Feature',
          properties: {
            name: 'inspectLine'
          },
          geometry: {
            type: 'LineString',
            coordinates: singlePointLine
          }
        })
      }

      // 没有任何有效线段就不 add，避免空数据导致图层异常
      if (!evaluateLineData.features.length) return

      // 记录计划线最后一个点（百度坐标），用于“已完成”状态撒点
      // 遍历所有线段，取每条线段的最后一个点，最终得到整条线路的最后一个点
      lastPlanPoint = null
      evaluateLineData.features.forEach((feature) => {
        const coords = feature.geometry?.coordinates || []
        if (coords && coords.length > 0) {
          const last = coords[coords.length - 1]
          if (Array.isArray(last) && last.length >= 2) {
            lastPlanPoint = { lng: last[0], lat: last[1] }
          }
        }
      })

      const lineOptions = {
        enablePicked: false,
        autoSelect: false,
        style: {
          strokeWeight: 10,
          // strokeColor: type == '无人机' ? '#6f1dad' : '#F5D244'
          strokeColor: '#F5D244' //6f1dad紫色  F5D244黄色
        }
      }
      lib.bmap.add({
        mapType: 'BLiner',
        tag: lib.enums.TagEnum.trackLine,
        options: lineOptions,
        layerData: evaluateLineData
      })
    }
  }
  
  // 根据历史轨迹点绘制路线（用于 wrj 类型）
  const setLineByHistoryPoints = (historyPoints) => {
    if (!historyPoints || historyPoints.length === 0) return
    
    const evaluateLineData = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {
            name: 'inspectLine'
          },
          geometry: {
            type: 'LineString',
            coordinates: historyPoints.map((item) => {
              const bd = gcj02tobd09(item.longitude * 1, item.latitude * 1)
              return [bd[0], bd[1]]
            })
          }
        }
      ]
    }
    
    const lineOptions = {
      enablePicked: false,
      autoSelect: false,
      style: {
        strokeWeight: 10,
        // strokeColor: '#6f1dad' // 无人机路线颜色紫色
        strokeColor: '#F5D244' // 无人机路线颜色黄色
      }
    }
    
    lib.bmap.add({
      mapType: 'BLiner',
      tag: lib.enums.TagEnum.trackLine,
      options: lineOptions,
      layerData: evaluateLineData
    })
  }
  //  MARK: 关联病害撒点
  const getOriDiseaseListApi = (id) => {
    if (!id) return
    const params = {
      // inspectionPlanId: 206
      inspectionPlanId: id
    }
    lib.api.overViewPageApi.diseaseList({ params }).then((res) => {
      if (res.success) {
        let list = res.result.list.filter((item) => {
          try {
            return item.coordinate && JSON.parse(item.coordinate).length > 0
          } catch (e) {
            return false
          }
        })
        if (!list.length) return
        lib.bmap.add(
          list.map((item) => {
            const coordinate = JSON.parse(item.coordinate)
            const bd = gcj02tobd09(coordinate[0] * 1, coordinate[1] * 1)
            return {
              mapType: 'BMarker',
              tag: 'diseasePointOverViewLink',
              position: { lng: bd[0], lat: bd[1] },
              // icon: { imageUrl: item.diseaseSource == 'rgjc' ? PersonInspect : CarInspect, size: { width: 56, height: 85 } },
              icon: {
                imageUrl: (() => {
                  const imageUrlMap = {
                    rgjc: PersonInspect,
                    znjc_fjdcd: UnVehicle
                  }
                  return imageUrlMap[item.diseaseSource] || CarInspect
                })(),
                size: { width: 56, height: 85 }
              },
              mouseover: (e) => {
                createPopWindow(
                  'DiseasePop',
                  {
                    left: e.pixel.x - 800 + 'px',
                    top: e.pixel.y - 200 + 'px',
                    tag: 'DiseasePop',
                    closeFunc: () => {}
                  },
                  item
                )
              },
              mouseout: (e) => {
                removeDialog('DiseasePop')
              }
            }
          })
        )
      }
    })
  }
  // 获取设备轨迹
  // options.drawAll: true 表示一次性绘制全部点；false 表示仅返回数据，由外部控制绘制
  const getHistoryLocation = async (detailData, options = { drawAll: true }) => {
    console.log('detailData', detailData)
    if (!detailData?.realStartDate) {
      console.log('detailData?.realStartDate', detailData?.realStartDate)
      return null
    }
    if (!detailData?.deviceCode) {
      console.log('detailData?.deviceCode', detailData?.deviceCode)
      return null
    }
    const params = {
      deviceCode: detailData.deviceCode,
      startDate: detailData.realStartDate,
      endDate: detailData.realEndDate || moment().format('YYYY-MM-DD 23:59:59')
    }
    console.log('params', params)
    let historyPoints = null
    await lib.api.overViewPageApi.getHistoryLocation(params).then((res) => {
      if (res.success && res.result) {
        historyPoints = res.result

        // 一次性绘制全部历史轨迹点（非执行中状态使用）
        if (options.drawAll) {
          lib.bmap.add(
            res.result.map((item, index) => {
              const bd = gcj02tobd09(item.longitude * 1, item.latitude * 1)
              // 记录轨迹点的第一个点（百度坐标），用于“已取消”状态撒点
              if (index === 0) {
                firstHistoryPoint = { lng: bd[0], lat: bd[1] }
              }
              return {
                mapType: 'BMarker',
                tag: 'historyList',
                position: { lng: bd[0], lat: bd[1] },
                icon: { imageUrl: GreenPoint, size: { width: 26, height: 26 } }
              }
            })
          )
        }
      }
    })
    return historyPoints
  }

  // 启动“执行中”状态下按时间进度逐个绘制轨迹点的动画
  const startProgressiveHistoryPoints = (points, realStartDate) => {
    stopProgressiveHistoryPoints()
    progressiveHistoryPoints = points || []
    progressiveRealStartDate = realStartDate
    // 先立即更新一次
    updateProgressiveHistoryPoints()
    // 每 20 秒刷新一次：根据当前时间计算应显示的点数
    progressiveTimer = setInterval(updateProgressiveHistoryPoints, 20000)
  }

  // 停止“执行中”轨迹动画
  const stopProgressiveHistoryPoints = () => {
    if (progressiveTimer) {
      clearInterval(progressiveTimer)
      progressiveTimer = null
    }
  }

  // 根据当前时间，按 20 秒一个点的规则绘制轨迹点，并在最后一个点撒 wrj.png
  const updateProgressiveHistoryPoints = () => {
    if (!progressiveHistoryPoints || !progressiveHistoryPoints.length || !progressiveRealStartDate) return

    const start = moment(progressiveRealStartDate)
    const now = moment()
    let elapsedMs = now.diff(start)
    if (elapsedMs <= 0) {
      // 还未到实际开始时间：不显示轨迹点与状态点
      lib.bmap.removeByTag('historyList')
      lib.bmap.removeByTag('wrjStatusPoint')
      return
    }

    // 每 20 秒增加 1 个点，例如：40 秒 => 2 个点，80 秒 => 4 个点
    let allowedCount = Math.floor(elapsedMs / 20000)
    if (allowedCount <= 0) {
      lib.bmap.removeByTag('historyList')
      lib.bmap.removeByTag('wrjStatusPoint')
      return
    }

    // 不超过轨迹总长度
    let drawnAll = false
    if (allowedCount >= progressiveHistoryPoints.length) {
      allowedCount = progressiveHistoryPoints.length
      drawnAll = true
    }

    // 先清除之前的轨迹点和状态点
    lib.bmap.removeByTag('historyList')
    lib.bmap.removeByTag('wrjStatusPoint')

    const markers = []
    let lastPointBd = null
    for (let i = 0; i < allowedCount; i++) {
      const item = progressiveHistoryPoints[i]
      const bd = gcj02tobd09(item.longitude * 1, item.latitude * 1)
      lastPointBd = { lng: bd[0], lat: bd[1] }
      markers.push({
        mapType: 'BMarker',
        tag: 'historyList',
        position: { lng: bd[0], lat: bd[1] },
        icon: { imageUrl: GreenPoint, size: { width: 26, height: 26 } }
      })
    }

    if (markers.length) {
      lib.bmap.add(markers)

      // 在最后一个点撒 wrj.png
      if (lastPointBd) {
        lib.bmap.add({
          mapType: 'BMarker',
          tag: 'wrjStatusPoint',
          position: { lng: lastPointBd.lng, lat: lastPointBd.lat },
          icon: {
            imageUrl: WrjStatusIcon,
            size: { width: 120, height: 190 }
          }
        })
      }
    }

    // 所有点都已经绘制完成，停止定时器
    if (drawnAll) {
      stopProgressiveHistoryPoints()
    }
  }

  // 根据工单状态撒点：
  // - 已取消：在轨迹点的第一个经纬度撒点 已完成：在黄色计划线最后一个经纬度撒点
  const addStatusPointByOrderStatus = (planDetail) => {
    if (!planDetail) return
    // 这个 wrj.png 状态点只针对“无人机工单”，避免点击其他工单也出现无人机点
    if (planDetail.inspectionType !== 'wrj') return
    if (planDetail.status=='ywc' || planDetail.status=='ygd' && lastPlanPoint) { // 已完成：用计划线最后一个点
      lib.bmap.add({
        mapType: 'BMarker',
        tag: 'wrjStatusPoint',
        position: { lng: lastPlanPoint.lng, lat: lastPlanPoint.lat },
        icon: {
          imageUrl: WrjStatusIcon,
          size: { width: 120, height: 190 } // 80 120
        }
      })
    }
    if (planDetail.status=='yqx' && firstHistoryPoint) {// 已取消：用轨迹点的第一个点
      lib.bmap.add({
        mapType: 'BMarker',
        tag: 'wrjStatusPoint',
        position: { lng: firstHistoryPoint.lng, lat: firstHistoryPoint.lat },
        icon: {
          imageUrl: WrjStatusIcon,
          size: { width: 120, height: 190 }
        }
      })
    }
  }

  // 清除关联信息
  const clearRelevance = () => {
    lib.bmap.removeByTag('diseasePointOverViewLink') // 清除关联的病害撒点
    lib.bmap.removeByTag('trackLine') // 清除轨迹线路 巡检路线
    lib.bmap.removeByTag('historyList') // 清除历史轨迹
    lib.bmap.removeByTag('wrjStatusPoint') // 清除状态撒点
    stopProgressiveHistoryPoints && stopProgressiveHistoryPoints()
    lib.store().storeScreenOverView.diseaseIsVisible = true
    lib.bmap.isShowLayer('diseasePointOverView', true) // 显示之前隐藏病害撒点
  }
  onMounted(() => {
    // 隐藏病害撒点
    lib.store().storeScreenOverView.diseaseIsVisible = false
    lib.bmap.isShowLayer('diseasePointOverView', false)
    bigScreenPlanById(props.data.item, props.data.type)
  })
  onUnmounted(() => {
    clearRelevance()
  })
</script>

<style scoped lang="scss">
  .plan-detail-pop {
    width: 600px;

    // height: 1342.93px;
    height: auto;
    min-height: 1300px;

    // -height: 1100px;
    padding-bottom: 20px;

    // height: 1200px;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsBg.png') no-repeat center;
    background-size: 100% 100%;
    .body-con {
      padding: 0 37px;
      .bottom-video {
        width: 100%;
        height: 288px;
        margin-top: 25px;
      }
    }
  }
</style>
