<!--
 * @Description: 大屏主页面
 * @Autor: qian
 * @Date: 2023-06-19 17:04:41
 * @LastEditors: tianmengxue 3117180756@qq.com
 * @LastEditTime: 2025-12-22 15:31:19
-->
<template>
  <div class="Screen" id="Screen">
    <!-- <div id="map-container"></div> -->
    <BMapContainer
      v-show="isShowBaiduMap"
      ref="refBMapContainer"
      :overlay-list="overlayList"
      :map-style-json="mapStyleNew"
      :height="2160"
      :zoom="13"
      :map-type="lib.store().screen.mapType"
      :center="center"
      style="position: absolute; background: #00223a"></BMapContainer>
    <!-- cesium -->
    <!-- <SuitCimPro v-show="!isShowBaiduMap" ref="RefCim" absolute top-0 style="z-index: 10; width: 100%; height: 100%"></SuitCimPro> -->
    <BimEngine v-if="!isShowBaiduMap"></BimEngine>

    <ScreenTop></ScreenTop>
    // 数智人位置
    <AIRobot />
    <div class="screen-movable-area">
      <ScreenLeft class="left-pannel" />
      <div class="screen-movable-area-main" id="popUpRoot">
        <ScreenMiddlePage></ScreenMiddlePage>
        <div class="show-hide-btn show-hide-btn-right" @click="handleHide('right')" v-if="showHideBtnRight">
          <img :src="getAssetsFile(`ScreenMiddle/right${showRight ? 'Hide' : 'Show'}.png`)" class="w40 h213" />
        </div>
      </div>
      <ScreenRight class="right-pannel" :class="{ show: showRight }" />
    </div>
    <ScreenBottom></ScreenBottom>
    <!-- 大图预览 -->
    <el-image-viewer
      v-if="storeDictionary.showBigImgList.length > 0"
      @close="closeViewer"
      :url-list="storeDictionary.showBigImgList"
      :initial-index="storeDictionary.showBigImgInitialIndex" />
  </div>
</template>

<script setup>
  import { onBeforeUnmount, onMounted, watch, ref, computed, nextTick } from 'vue'

  import ScreenBottom from './ScreenBottom/index.vue'
  import ScreenLeft from './ScreenLeft/index.vue'
  import ScreenMiddlePage from './ScreenMiddlePage/index.vue'
  import ScreenRight from './ScreenRight/index.vue'
  import ScreenTop from './ScreenTop/index.vue'
  import BimEngine from '@/components/BimEngine/index.vue'
  import BMapContainer from '@/components/BMapContainer/index.vue'

  import { getDiseaseList, objRoad, useDiseasePage, cancelApi as cancelDiseaseApi } from '@/hooks/useDiseasePage.js'
  import { useEvaluatePage } from '@/hooks/useEvaluatePage.js'
  import { clearDiseaseList, setDiseaseList, useOverView } from '@/hooks/useOverView.js'
  import useStore from '@/store'
  // import { gcj02tobd09, wgs84tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
  import { gcj02tobd09, wgs84tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
  import { getAssetsFile } from '@/utils/index.js'
  import lib from '@/utils/lib.ts'
  import MyMap from '@/utils/map.js'
  import custom_map_config from '@/utils/mapData/custom_map_config .json'
  import { mapStyleNew } from '@/utils/mapStyle'
  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  const { storeDictionary, screen } = useStore()
  import AIRobot from '@/components/AIRobot/index.vue'
  const { storeScreenMapPoint } = lib.store()
  import moment from 'moment';
  useOverView()
  // const { setDiseaseList, clearDiseaseList } = useOverView()
  const { setLineEvaluate } = useEvaluatePage() // 评价页执行
  const clusterLayer = ref(null)
  const refBMapContainer = ref(null)
  const RefCim = ref()
  let tileset = null
  const showRight = ref(true)

  const handleHide = (leftOrRight, value) => {
    if (value === undefined) {
      showRight.value = !showRight.value
    } else {
      showRight.value = value
    }
  }

  const center = ref({ lng: 121.56144104821945, lat: 31.21726303378706 })
  useDiseasePage()
  // 关闭 清空 大图预览
  const closeViewer = () => {
    storeDictionary.DIALOG_IMG([])
  }
  const overlayList = computed(() => {
    return lib.MyBMap.state.overlayList ?? []
  })
  const isShowBaiduMap = computed(() => {
    return !screen.isCimMap
  })
  // 设置地图倾斜角度
  const setMapTilt = (tiltValue) => {
    // 只有在显示百度地图时才设置倾斜角度
    if (isShowBaiduMap.value && lib.bmap) {
      try {
        const mapInstance = lib.bmap.getInstance()
        if (mapInstance && typeof mapInstance.setTilt === 'function') {
          // tilt 为 true 时显示"不倾斜"（0度），tilt 为 false 时显示"倾斜"（45度）
          // 因为开关文本逻辑：active-text="不倾斜"，inactive-text="倾斜"
          const tiltAngle = tiltValue ? 0 : 50
          mapInstance.setTilt(tiltAngle)
        }
      } catch (error) {
        console.warn('设置地图倾斜角度失败:', error)
      }
    }
  }

  watch(
    () => screen.isCimMap,
    (val) => {
      tileset && (tileset.show = val)
    }
  )
  // 监听地图显示状态，切换地图类型时设置倾斜角度
  watch(
    () => isShowBaiduMap.value,
    (val) => {
      if (val) {
        // 切换到百度地图时，延迟设置倾斜角度，确保地图实例已初始化
        setTimeout(() => {
          setMapTilt(screen.tilt)
        }, 300)
      }
    }
  )

  // 监听地图倾斜角度
  watch(
    () => screen.tilt,
    (val) => {
      setMapTilt(val)
    },
    { immediate: false }
  )
  // 保存线路
  let layerLine = null
  // 项目线路请求序号：用于避免切换项目/条件快速变化时，旧请求回包把旧线路又画回来
  let projectLineReqSeq = 0
  const getStructureList = (status) => {
    lib.bmap.removeByTag('ProjectLine')
    // layerLine && lib.bmap.getInstance().removeNormalLayer(layerLine)
    // lib.api.structureApi.list({ params: { projectId: lib.store().screen.projectId, leaf: true } }).then((response) => {
    const params = {
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : []
    }
    if (lib.store().screen.activePage === 'EvaluatePage') {
      params.roadType = lib.store().screen.selectedRoadType
    }
    // const colors = ['#4BE6FF', '#E99D42', '#7F83F7', '#7F83F7']
    const colors = ['#4BE6FF', '#4BE6FF', '#4BE6FF', '#4BE6FF']
    // lib.api.structureApi.getProjectStructures(params).then(async (response) => {
    //   if (response.success && response.result) {
    //     const list = response.result
    //     list.forEach((_) => {
    //       if (_.coordinate) {
    //         let arr = JSON.parse(_.coordinate)[0]
    //         let arrBaidu = []
    //         arr.map((item) => {
    //           arrBaidu.push(gcj02tobd09(item[0], item[1]))
    //         })
    //         _.coordinateBaidu = JSON.stringify([arrBaidu])
    //       }
    //     })
    //     const lineData = []
    //     list.forEach((_) => {
    //       if (_.coordinate) {
    //         const lineItem = {
    //           type: 'Feature',
    //           item: _,
    //           geometry: {
    //             type: 'LineString',
    //             coordinates: JSON.parse(_.coordinateBaidu)[0]
    //           },
    //           properties: {
    //             name: 'project' + parseInt(_.projectId % 4)
    //           }
    //           // color: 'blue'
    //         }
    //         lineData.push(lineItem)
    //       }
    //     })
    //     // console.log(lineData, '1111111111')
    //     let icon3 = '//mapopen-pub-jsapigl.bj.bcebos.com/svgmodel/Icon_road_green_arrow.png'
    //     const style = {
    //       borderColor: 'rgba(27, 142, 236, .6)',
    //       borderWeight: 2,
    //       strokeWeight: 10,
    //       strokeLineCap: 'butt',
    //       strokeColor: ['match', ['get', 'name'], 'project0', colors[0], 'project1', colors[1], 'project2', colors[2], 'project3', colors[3], '#4BE6FF']
    //     }
    //     if (status == 'green') {
    //       ;(style.strokeTextureUrl = ['match', ['get', 'name'], 'project0', icon3, 'project1', icon3, 'project2', icon3, 'project3', icon3, icon3]),
    //         (style.strokeTextureWidth = ['match', ['get', 'name'], 'project0', 32, 16]),
    //         (style.strokeTextureHeight = ['match', ['get', 'name'], 'project0', 64, 64])
    //     }
    //     lib.bmap.add({
    //       mapType: 'BLiner',
    //       tag: lib.enums.TagEnum.ProjectLine,
    //       options: {
    //         enablePicked: true,
    //         autoSelect: true,
    //         // style: {
    //         //   borderColor: 'rgba(27, 142, 236, .6)',
    //         //   borderWeight: 2,
    //         //   strokeWeight: 10,
    //         //   strokeColor: ['match', ['get', 'name'], 'project0', colors[0], 'project1', colors[1], 'project2', colors[2], 'project3', colors[3], '#4BE6FF']
    //         //   // strokeTextureUrl: ['match', ['get', 'name'], 'project0', icon3, 'project1', icon3, 'project2', icon3, 'project3', icon3, icon3],
    //         //   // strokeTextureWidth: ['match', ['get', 'name'], 'project0', 32, 16],
    //         //   // strokeTextureHeight: ['match', ['get', 'name'], 'project0', 64, 64]
    //         //   // strokeColor: ['match', ['get', 'name'], 'project0', colors[0], 'project1', colors[1], 'project2', colors[2], 'project3', colors[3], '#4BE6FF']
    //         //   // strokeColor: ['case', ['boolean', ['feature-state', 'picked'], false], '#6704ff', ['match', ['get', 'name'], 'project1', '#ce4848', 'demo2', 'red', 'demo3', '#666', '#6704ff']]
    //         // }
    //         style: style,
    //         zIndex: 1
    //       },
    //       layerData: {
    //         type: 'FeatureCollection',
    //         features: lineData
    //       },
    //       mousemove: (e) => {
    //         removeDialog('LinePop')
    //         createPopWindow(
    //           'LinePop',
    //           {
    //             left: e.pixel.x - 832 + 'px',
    //             top: e.pixel.y - 152 + 'px',
    //             tag: 'LinePop'
    //           },
    //           e.value.dataItem.item
    //         )
    //       },
    //       onLeave: () => {
    //         removeDialog('LinePop')
    //       },
    //       onClick: (e) => {
    //         removeDialog('LuGeDetail')
    //         if (lib.store().storeScreenOverView.scopeOfInspection) {
    //           // 存在左上角巡检范围
    //           createPopWindow(
    //             'LuGeDetail',
    //             {
    //               left: e.pixel.x - 832 + 'px',
    //               top: e.pixel.y - 152 + 'px',
    //               tag: 'LuGeDetail'
    //             },
    //             e.value.dataItem.item
    //           )
    //         }
    //       }
    //     })

    //     // 设置中心点
    //     let centerPoint = null
    //     if (screen.projectInfo?.centerStore) {
    //       const centers = screen.projectInfo.centerStore.split(',')
    //       const centerPointBd = gcj02tobd09(centers[0], centers[1])
    //       centerPoint = new BMapGL.Point(centerPointBd[0], centerPointBd[1])
    //     } else {
    //       if (list.length > 0 && list[0]?.coordinateBaidu) {
    //         const coordinateBaidu = JSON.parse(list[0].coordinateBaidu)
    //         const coordinates = list.map((_) => {
    //           return _.coordinateBaidu ? JSON.parse(_.coordinateBaidu)?.[0]?.[0] : []
    //         })

    //         const getCenterPoint = (coordinates) => {
    //           let sumX = 0
    //           let sumY = 0
    //           let validCount = 0 // 添加有效坐标点计数器

    //           coordinates.forEach((coord) => {
    //             if (coord[0] && coord[1]) {
    //               sumX += coord[0]
    //               sumY += coord[1]
    //               validCount++ // 累加有效坐标点数量
    //             }
    //           })

    //           // 防止除以0，如果没有有效坐标则返回 [0, 0] 或其他默认值
    //           if (validCount === 0) {
    //             return [0, 0] // 或者根据业务需求返回其他默认值
    //           }

    //           const centerX = sumX / validCount
    //           const centerY = sumY / validCount
    //           return [centerX, centerY]
    //         }

    //         const centerPoints = getCenterPoint(coordinates)
    //         centerPoint = new BMapGL.Point(centerPoints[0], centerPoints[1])
    //       }
    //     }
    //     await nextTick()
    //     if (centerPoint) {
    //       lib.MyBMap.map.panTo(centerPoint)
    //     }
    //   }
    // })
  }
  const getProjectList = (status) => {
    // 每次发起获取线路请求，都递增序号；仅允许最后一次请求的回包生效
    const reqSeq = ++projectLineReqSeq
    const projectIdSnapshot = lib.store().screen.projectId
    const activePageSnapshot = lib.store().screen.activePage
    const selectedRoadTypeSnapshot = lib.store().screen.selectedRoadType

    lib.bmap.removeByTag('ProjectLine')
    const params = {
      projectIdList: projectIdSnapshot ? [projectIdSnapshot] : []
    }
    if (activePageSnapshot === 'EvaluatePage') {
      params.roadType = selectedRoadTypeSnapshot
    }
    const colors = ['#B5B7B7', '#B5B7B7', '#B5B7B7', '#B5B7B7']
    // const colors = ['#99D7D9', '#99D7D9', '#99D7D9', '#99D7D9']
    // const colors = ['#4BE6FF', '#4BE6FF', '#4BE6FF', '#4BE6FF']
    
    lib.api.structureApi.getProjectStructures(params).then(async (response) => {
      // 如果已经触发了更新的请求（切项目/切条件），则丢弃旧回包，避免旧线路“回魂”
      if (reqSeq !== projectLineReqSeq) return
      // 如果项目ID已变化，也直接丢弃（双保险）
      if (projectIdSnapshot !== lib.store().screen.projectId) return

      if (response.success && response.result) {
        const list = response.result
        list.forEach((_) => {
          if (_.coordinate) {
            let arr = JSON.parse(_.coordinate)[0]
            let arrBaidu = []
            arr.map((item) => {
              arrBaidu.push(gcj02tobd09(item[0], item[1]))
            })
            _.coordinateBaidu = JSON.stringify([arrBaidu])
          }
        })
        const lineData = []
        list.forEach((_) => {
          if (_.coordinate) {
            const lineItem = {
              type: 'Feature',
              item: _,
              geometry: {
                type: 'LineString',
                coordinates: JSON.parse(_.coordinateBaidu)[0]
              },
              properties: {
                name: 'project' + parseInt(_.projectId % 4)
              }
            }
            lineData.push(lineItem)
          }
        })
        
        let icon3 = '//mapopen-pub-jsapigl.bj.bcebos.com/svgmodel/Icon_road_green_arrow.png'
        const style = {
          borderColor: 'rgba(27, 142, 236, .6)',
          borderWeight: 2,
          strokeWeight: 10,
          strokeLineCap: 'butt',
          strokeColor: ['match', ['get', 'name'], 'project0', colors[0], 'project1', colors[1], 'project2', colors[2], 'project3', colors[3], '#4BE6FF']
        }
        if (status == 'green') {
          style.strokeTextureUrl = ['match', ['get', 'name'], 'project0', icon3, 'project1', icon3, 'project2', icon3, 'project3', icon3, icon3]
          style.strokeTextureWidth = ['match', ['get', 'name'], 'project0', 32, 16]
          style.strokeTextureHeight = ['match', ['get', 'name'], 'project0', 64, 64]
        }
        
        // 绘制前再清一次，确保地图上只保留当前快照对应的线路
        lib.bmap.removeByTag('ProjectLine')
        lib.bmap.add({
          mapType: 'BLiner',
          tag: lib.enums.TagEnum.ProjectLine,
          options: {
            enablePicked: true,
            autoSelect: true,
            style: style,
            zIndex: 1
          },
          layerData: {
            type: 'FeatureCollection',
            features: lineData
          },
          mousemove: (e) => {
            removeDialog('LinePop')
            createPopWindow(
              'LinePop',
              {
                left: e.pixel.x - 832 + 'px',
                top: e.pixel.y - 152 + 'px',
                tag: 'LinePop'
              },
              e.value.dataItem.item
            )
          },
          onLeave: () => {
            removeDialog('LinePop')
          },
          onClick: (e) => {
            removeDialog('LuGeDetail')
            if (lib.store().storeScreenOverView.scopeOfInspection) {
              // 存在左上角巡检范围
              createPopWindow(
                'LuGeDetail',
                {
                  left: e.pixel.x - 832 + 'px',
                  top: e.pixel.y - 152 + 'px',
                  tag: 'LuGeDetail'
                },
                e.value.dataItem.item
              )
            }
          }
        })

        // 设置中心点
        let centerPoint = null
        if (screen.projectInfo?.centerStore) {
          const centers = screen.projectInfo.centerStore.split(',')
          const centerPointBd = gcj02tobd09(centers[0], centers[1])
          centerPoint = new BMapGL.Point(centerPointBd[0], centerPointBd[1])
        } else {
          if (list.length > 0 && list[0]?.coordinateBaidu) {
            const coordinateBaidu = JSON.parse(list[0].coordinateBaidu)
            const coordinates = list.map((_) => {
              return _.coordinateBaidu ? JSON.parse(_.coordinateBaidu)?.[0]?.[0] : []
            })

            const getCenterPoint = (coordinates) => {
              let sumX = 0
              let sumY = 0
              let validCount = 0 // 添加有效坐标点计数器

              coordinates.forEach((coord) => {
                if (coord[0] && coord[1]) {
                  sumX += coord[0]
                  sumY += coord[1]
                  validCount++ // 累加有效坐标点数量
                }
              })

              // 防止除以0，如果没有有效坐标则返回 [0, 0] 或其他默认值
              if (validCount === 0) {
                return [0, 0] // 或者根据业务需求返回其他默认值
              }

              const centerX = sumX / validCount
              const centerY = sumY / validCount
              return [centerX, centerY]
            }

            const centerPoints = getCenterPoint(coordinates)
            centerPoint = new BMapGL.Point(centerPoints[0], centerPoints[1])
          }
        }
        await nextTick()
        if (centerPoint) {
          lib.MyBMap.map.panTo(centerPoint)
        }
      }
    })
  }
  const mapClick = (e) => {
    let pt = e.point
    console.log('您点击的经纬度坐标为：\n经度：' + pt.lng + '\n纬度：' + pt.lat, e)
  }

  // 车辆轨迹相关
  const carTrackInterval = ref(null) // 车辆轨迹定时器
  const carTrackPoints = ref([]) // 存储车辆轨迹点
  const carMarker = ref(null) // 车辆标记
  const mockTrackIndex = ref(0) // 模拟数据索引，用于控制返回的轨迹点数量
  let recallTrackTimer = null // 回溯轨迹更新定时器
  const isFirstCarTrackLoad = ref(true) // 是否是第一次加载轨迹数据
  const pendingTrackPoints = ref([]) // 待绘制的轨迹点队列
  const drawTrackInterval = ref(null) // 分批绘制轨迹的定时器
  const drawnTrackPointsCount = ref(0) // 当前已绘制的轨迹点数量
  const pointsPerDraw = ref(5) // 每次绘制的轨迹点数量
  const carVideoPopId = ref(null) // 车辆视频弹框ID
  const carVideoPopUpdateTimer = ref(null) // 弹框位置更新定时器
  const carVideoPopEventHandlers = ref([]) // 弹框位置更新事件处理器

  // 生成模拟轨迹数据（当接口返回404或失败时使用）
  const generateMockTrackData = () => {
    // 使用当前地图中心点作为起点，生成一条模拟轨迹
    const startLng = center.value.lng || 121.56144104821945
    const startLat = center.value.lat || 31.21726303378706
    
    // 模拟一条行驶轨迹（每次返回递增的点）
    const mockPoints = []
    const totalPoints = 30 // 总共30个点
    const pointsPerRequest = 3 // 每次请求返回3个新点
    const currentPoints = Math.min(mockTrackIndex.value + pointsPerRequest, totalPoints) // 每次返回3个新点，最多30个
    
    // 模拟车牌号和设备编码
    const mockCarName = '沪DCK725' // 模拟车牌号
    const mockDeviceCode = 'UA800331480196' // 模拟设备编码
    
    for (let i = 0; i < currentPoints; i++) {
      // 生成一条弯曲的轨迹，模拟车辆行驶路径
      const progress = i / totalPoints // 进度 0-1
      const angle = progress * Math.PI * 2 // 生成一个圆形路径
      
      // 生成一条稍微弯曲的路径
      const offsetLng = (i * 0.001) + Math.sin(angle) * 0.0005 // 向东移动，带正弦波动
      const offsetLat = (i * 0.0005) + Math.cos(angle) * 0.0003 // 向北移动，带余弦波动
      
      // 模拟时间戳（每5秒一个点）
      const monitorTime = new Date().getTime() + i * 5000
      
      // 模拟速度和方向（后面的点才有这些字段）
      const mockData = {
        deviceCode: mockDeviceCode,
        latitude: startLat + offsetLat,
        longitude: startLng + offsetLng,
        monitorTime: monitorTime,
        name: mockCarName
      }
      
      // 后面的点添加方向和速度字段（模拟真实数据格式）
      if (i > 0) {
        mockData.direction = (angle * 180 / Math.PI) % 360 // 转换为角度
        mockData.speed = 0.05 + Math.random() * 0.1 // 模拟速度 0.05-0.15
      }
      
      mockPoints.push(mockData)
    }
    
    // 更新索引，下次返回更多点
    mockTrackIndex.value = currentPoints
    
    return {
      success: true,
      result: mockPoints
    }
  }

  // 获取车辆轨迹数据
  const getCarTrackData = async () => {
    try {
      // 获取车牌号列表
      // 方式1：从车辆列表接口获取（推荐）
      let carPlateList = []
      try {
        const carListRes = await lib.api.inspectionPlanDeviceApi.queryCarVideoList({
          projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : []
        })
        if (carListRes.success && carListRes.result && carListRes.result.length > 0) {
          carPlateList = carListRes.result.map((car) => car.carPlate).filter((plate) => plate)
        }
      } catch (error) {
        console.warn('获取车辆列表失败，使用空列表:', error)
      }
      
      // 方式2：如果上面获取失败，可以手动指定车牌号
      // carPlateList = ['沪A12345', '沪B67890'] // 根据实际情况修改
      
      if (carPlateList.length === 0) {
        console.warn('没有可用的车牌号，跳过轨迹获取')
        // return
      }
      
      const params = {
        // carPlateList: carPlateList
        deviceCode: "8UUXN8E00A0KJ7",
        endDate: moment().format('YYYY-MM-DD HH:mm:ss'),
        startDate: "2026-01-09 00:00:00"
        // startDate: "2026-01-08 11:20:00"
      }
      
      let response = null
      try {
        // 尝试调用真实接口
        response = await lib.api.structureApi.getCarLocateHisByCarPlateList(params)
      } catch (error) {
        // 如果接口返回404或其他错误，使用模拟数据
        console.warn('接口调用失败，使用模拟数据:', error)
        response = generateMockTrackData()
      }
      
      // 如果接口返回失败（非success），也使用模拟数据
      if (!response || !response.success) {
        console.warn('接口返回失败，使用模拟数据')
        response = generateMockTrackData()
      }
      
      if (response.success && response.result && response.result.length > 0) {
        // 处理返回的数据格式：[{deviceCode, latitude, longitude, monitorTime, name, direction?, speed?}, ...]
        const resultList = Array.isArray(response.result) ? response.result : [response.result]
        
        // 按时间戳排序，确保轨迹点按时间顺序
        const sortedList = resultList.sort((a, b) => {
          const timeA = a.monitorTime || 0
          const timeB = b.monitorTime || 0
          return timeA - timeB
        })
        
        // 过滤有效坐标并转换为百度坐标系
        const newPoints = sortedList
          .filter((item) => item.longitude && item.latitude)
          .map((item) => {
            // 坐标转换：接口返回的是 GCJ02 或 WGS84 坐标系，需要转换为百度坐标系
            const bd = gcj02tobd09(item.longitude, item.latitude)
            return {
              point: [bd[0], bd[1]],
              monitorTime: item.monitorTime,
              name: item.name,
              deviceCode: item.deviceCode,
              direction: item.direction,
              speed: item.speed
            }
          })
        
        // 合并新的轨迹点（去重，避免重复添加相同的点）
        // 使用 monitorTime 来判断是否是新点，而不是仅用坐标
        newPoints.forEach((item) => {
          const exists = carTrackPoints.value.some(
            (p) => p.monitorTime === item.monitorTime || 
                  (Math.abs(p.point[0] - item.point[0]) < 0.0001 && 
                   Math.abs(p.point[1] - item.point[1]) < 0.0001)
          )
          if (!exists) {
            carTrackPoints.value.push(item)
          }
        })
        
        // 按时间戳重新排序所有轨迹点
        carTrackPoints.value.sort((a, b) => {
          const timeA = a.monitorTime || 0
          const timeB = b.monitorTime || 0
          return timeA - timeB
        })
        
        // 将新的轨迹点添加到待绘制队列（只添加新点，避免重复）
        newPoints.forEach((item) => {
          const exists = pendingTrackPoints.value.some(
            (p) => p.monitorTime === item.monitorTime || 
                  (Math.abs(p.point[0] - item.point[0]) < 0.0001 && 
                   Math.abs(p.point[1] - item.point[1]) < 0.0001)
          )
          if (!exists) {
            pendingTrackPoints.value.push(item)
          }
        })
        
        // 按时间戳重新排序待绘制队列
        pendingTrackPoints.value.sort((a, b) => {
          const timeA = a.monitorTime || 0
          const timeB = b.monitorTime || 0
          return timeA - timeB
        })
        
        // 启动分批绘制（如果还没有启动）
        if (!drawTrackInterval.value) {
          drawTrackIncrementally()
        }
        
        // 如果是第一次加载轨迹数据，将第一个点的经纬度设置为地图中心点
        if (isFirstCarTrackLoad.value && pendingTrackPoints.value.length > 0) {
          const firstPoint = pendingTrackPoints.value[0].point
          if (firstPoint && firstPoint.length === 2) {
            // 使用 nextTick 确保视图更新完成，然后延迟执行确保图层已渲染
            nextTick(() => {
              setTimeout(() => {
                setMapCenterToFirstPoint(firstPoint)
              }, 1000)
            })
          }
        }
      }
    } catch (error) {
      // 如果所有尝试都失败，使用模拟数据
      console.error('获取车辆轨迹失败，使用模拟数据:', error)
      const mockResponse = generateMockTrackData()
      if (mockResponse.success && mockResponse.result && mockResponse.result.length > 0) {
        // 处理模拟数据，格式与真实接口一致
        const resultList = Array.isArray(mockResponse.result) ? mockResponse.result : [mockResponse.result]
        
        // 按时间戳排序
        const sortedList = resultList.sort((a, b) => {
          const timeA = a.monitorTime || 0
          const timeB = b.monitorTime || 0
          return timeA - timeB
        })
        
        // 过滤有效坐标并转换为百度坐标系
        const newPoints = sortedList
          .filter((item) => item.longitude && item.latitude)
          .map((item) => {
            // 模拟数据已经是百度坐标系，但为了统一处理也进行转换
            const bd = gcj02tobd09(item.longitude, item.latitude)
            return {
              point: [bd[0], bd[1]],
              monitorTime: item.monitorTime,
              name: item.name,
              deviceCode: item.deviceCode,
              direction: item.direction,
              speed: item.speed
            }
          })
        
        // 合并新的轨迹点（去重）
        newPoints.forEach((item) => {
          const exists = carTrackPoints.value.some(
            (p) => p.monitorTime === item.monitorTime || 
                  (Math.abs(p.point[0] - item.point[0]) < 0.0001 && 
                   Math.abs(p.point[1] - item.point[1]) < 0.0001)
          )
          if (!exists) {
            carTrackPoints.value.push(item)
          }
        })
        
        // 按时间戳重新排序所有轨迹点
        carTrackPoints.value.sort((a, b) => {
          const timeA = a.monitorTime || 0
          const timeB = b.monitorTime || 0
          return timeA - timeB
        })
        
        // 将新的轨迹点添加到待绘制队列（只添加新点，避免重复）
        newPoints.forEach((item) => {
          const exists = pendingTrackPoints.value.some(
            (p) => p.monitorTime === item.monitorTime || 
                  (Math.abs(p.point[0] - item.point[0]) < 0.0001 && 
                   Math.abs(p.point[1] - item.point[1]) < 0.0001)
          )
          if (!exists) {
            pendingTrackPoints.value.push(item)
          }
        })
        
        // 按时间戳重新排序待绘制队列
        pendingTrackPoints.value.sort((a, b) => {
          const timeA = a.monitorTime || 0
          const timeB = b.monitorTime || 0
          return timeA - timeB
        })
        
        // 启动分批绘制（如果还没有启动）
        if (!drawTrackInterval.value) {
          drawTrackIncrementally()
        }
      }
    }
  }

  // 设置地图中心点到第一个轨迹点
  const setMapCenterToFirstPoint = (firstPoint) => {
    try {
      if (!firstPoint || firstPoint.length !== 2) {
        console.warn('轨迹点格式错误:', firstPoint)
        return
      }
      
      const [lng, lat] = firstPoint
      console.log('准备设置地图中心点:', { lng, lat, isFirstCarTrackLoad: isFirstCarTrackLoad.value })
      
      // 确保地图实例已初始化
      if (!lib.bmap) {
        console.warn('lib.bmap 未初始化，延迟重试')
        // 如果未初始化，延迟重试
        setTimeout(() => {
          setMapCenterToFirstPoint(firstPoint)
        }, 500)
        return
      }
      
      const mapInstance = lib.bmap.getInstance()
      if (!mapInstance) {
        console.warn('地图实例未获取到，延迟重试')
        // 如果实例未获取到，延迟重试
        setTimeout(() => {
          setMapCenterToFirstPoint(firstPoint)
        }, 500)
        return
      }
      
      console.log('开始设置地图中心点:', { lng, lat, mapInstance: !!mapInstance })
      
      // 优先使用 flyTo 方法（平滑动画）
      if (lib.bmap && typeof lib.bmap.flyTo === 'function') {
        lib.bmap.flyTo(lng, lat, 16)
        console.log('✅ 使用 flyTo 设置中心点成功:', { lng, lat, zoom: 16 })
        isFirstCarTrackLoad.value = false
        return
      }
      
      // 备用方法1：使用 panTo
      if (mapInstance.panTo && typeof mapInstance.panTo === 'function') {
        mapInstance.panTo(new BMapGL.Point(lng, lat))
        if (mapInstance.setZoom && typeof mapInstance.setZoom === 'function') {
          mapInstance.setZoom(16)
        }
        console.log('✅ 使用 panTo 设置中心点成功:', { lng, lat, zoom: 16 })
        isFirstCarTrackLoad.value = false
        return
      }
      
      // 备用方法2：使用 centerAndZoom
      if (mapInstance.centerAndZoom && typeof mapInstance.centerAndZoom === 'function') {
        mapInstance.centerAndZoom(new BMapGL.Point(lng, lat), 16)
        console.log('✅ 使用 centerAndZoom 设置中心点成功:', { lng, lat, zoom: 16 })
        isFirstCarTrackLoad.value = false
        return
      }
      
      console.warn('❌ 未找到可用的设置中心点方法')
    } catch (error) {
      console.error('❌ 设置地图中心点失败:', error)
    }
  }

  // 分批绘制车辆轨迹（每隔2秒绘制一部分）
  const drawTrackIncrementally = () => {
    // 如果定时器已经在运行，不需要重新启动
    if (drawTrackInterval.value) {
      return
    }
    
    // 如果待绘制队列为空，直接返回
    if (pendingTrackPoints.value.length === 0) {
      return
    }
    
    // 如果已绘制数量为0，说明是第一次启动，重置为0
    // 如果已绘制数量大于0，说明之前已经绘制过，继续从上次的位置绘制
    
    // 每隔2秒绘制一部分数据
    drawTrackInterval.value = setInterval(() => {
      // 如果待绘制队列为空，清除定时器
      if (pendingTrackPoints.value.length === 0) {
        clearInterval(drawTrackInterval.value)
        drawTrackInterval.value = null
        drawnTrackPointsCount.value = 0
        return
      }
      
      // 计算本次要绘制的点数量
      const currentCount = drawnTrackPointsCount.value
      const nextCount = Math.min(currentCount + pointsPerDraw.value, pendingTrackPoints.value.length)
      
      // 获取本次要绘制的点（从已绘制的数量到下一个数量）
      const pointsToDraw = pendingTrackPoints.value.slice(0, nextCount)
      
      // 绘制这部分轨迹
      if (pointsToDraw.length > 0) {
        updateCarTrack(pointsToDraw)
        drawnTrackPointsCount.value = nextCount
      }
      
      // 如果所有点都已绘制完成，但不清除定时器，等待新数据
      // 因为接口每5秒会返回新数据，可能会有新点加入
      if (nextCount >= pendingTrackPoints.value.length) {
        // 不清除定时器，等待新数据到达
        // 如果2秒后还是没有新数据，定时器会在下次检查时发现队列没有增长
      }
    }, 2000) // 每隔2秒执行一次
  }

  // 统一的位置计算函数（确保创建和更新使用相同的计算方式）
  const calculatePopPosition = (lng, lat, pixel = null) => {
    // 统一的偏移量
    const offsetX = -1000 // 弹框距离标记的横向偏移（负值表示在标记左侧）
    const offsetY = -750 // 弹框距离标记的纵向偏移（负值表示在标记上方）
    
    let calculatedPixel = pixel
    // 如果没有传入 pixel，根据经纬度计算
    if (!calculatedPixel) {
      const mapInstance = lib.bmap?.getInstance()
      if (mapInstance) {
        try {
          const point = new BMapGL.Point(lng, lat)
          calculatedPixel = mapInstance.pointToPixel(point)
        } catch (error) {
          console.warn('计算像素坐标失败:', error)
          return null
        }
      }
    }
    
    if (!calculatedPixel || !calculatedPixel.x || !calculatedPixel.y) {
      console.warn('像素坐标无效:', calculatedPixel)
      return null
    }
    
    // 获取弹框容器（popUpRoot）的位置
    const popUpRoot = document.getElementById('popUpRoot')
    if (!popUpRoot) {
      console.warn('popUpRoot 元素不存在')
      return null
    }
    
    const rootRect = popUpRoot.getBoundingClientRect()
    if (!rootRect) {
      console.warn('无法获取 popUpRoot 的位置信息')
      return null
    }
    
    // 计算相对于popUpRoot的位置
    const left = calculatedPixel.x - rootRect.left + offsetX
    const top = calculatedPixel.y - rootRect.top + offsetY
    
    // 边界检查：确保位置在合理范围内（避免出现在屏幕外）
    // 如果计算出的位置太小（可能是负数或接近0），说明计算有问题
    if (Math.abs(left) > 10000 || Math.abs(top) > 10000) {
      console.warn('计算出的位置异常:', { left, top, pixel: calculatedPixel, rootRect })
      return null
    }
    
    return { left, top }
  }

  // 更新车辆视频弹框位置
  const updateCarVideoPopPosition = (lng, lat) => {
    if (!carVideoPopId.value) return
    
    try {
      // 使用统一的位置计算函数
      const position = calculatePopPosition(lng, lat)
      if (!position) return
      
      // 获取弹框DOM元素
      const popElement = document.getElementById(carVideoPopId.value + '_parent')
      if (!popElement) return
      
      // 直接设置样式，确保位置准确
      popElement.style.left = position.left + 'px'
      popElement.style.top = position.top + 'px'
      popElement.style.position = 'absolute'
      popElement.style.zIndex = '1000'
    } catch (error) {
      console.warn('更新车辆视频弹框位置失败:', error)
    }
  }

  // 显示车辆视频弹框
  const showCarVideoPop = (lng, lat, pixel) => {
    // 如果弹框已存在，检查 DOM 是否真的存在
    if (carVideoPopId.value) {
      const popElement = document.getElementById(carVideoPopId.value + '_parent')
      // 如果 DOM 存在，说明弹框真的还在，直接返回不重新创建
      if (popElement) {
        // 即使弹框存在，也更新一次位置，确保位置正确
        nextTick(() => {
          updateCarVideoPopPosition(lng, lat)
        })
        return
      } else {
        // 如果 DOM 不存在但 carVideoPopId.value 还有值，说明被外部清除了，需要清空引用和事件监听器
        carVideoPopId.value = null
      }
    }
    
    // 强制清除所有相关的弹框和事件监听器（防止重复创建）
    removeDialog('CarVideoPop')
    carVideoPopId.value = null
    
    // 确保清空之前的事件监听器和定时器（防止重复添加）
    if (carVideoPopEventHandlers.value.length > 0) {
      const mapInstance = lib.bmap?.getInstance()
      if (mapInstance) {
        carVideoPopEventHandlers.value.forEach(({ eventType, handler }) => {
          try {
            mapInstance.removeEventListener(eventType, handler)
          } catch (error) {
            console.warn('移除地图事件监听器失败:', error)
          }
        })
      }
      carVideoPopEventHandlers.value = []
    }
    if (carVideoPopUpdateTimer.value) {
      clearInterval(carVideoPopUpdateTimer.value)
      carVideoPopUpdateTimer.value = null
    }
    
    // 使用统一的位置计算函数计算弹框位置
    let initialLeft = '50%'
    let initialTop = '50%'
    
    const position = calculatePopPosition(lng, lat, pixel)
    if (position) {
      initialLeft = position.left + 'px'
      initialTop = position.top + 'px'
    }
    
    // 创建弹框，使用计算出的初始位置
    const popWindow = createPopWindow(
      'CarVideoPop',
      {
        left: initialLeft,
        top: initialTop,
        tag: 'CarVideoPop',
        appendParent: 'popUpRoot',
        zIndex: 1000
      }
    )
    
    carVideoPopId.value = popWindow.id
    
    // 创建弹窗后，使用 nextTick 确保 DOM 已渲染，然后立即更新一次位置（确保位置准确）
    // 使用延迟确保弹框 DOM 完全渲染后再更新位置
    nextTick(() => {
      setTimeout(() => {
        // 再次使用统一的位置计算函数更新位置，确保位置准确
        const position = calculatePopPosition(lng, lat, pixel)
        if (position && carVideoPopId.value) {
          const popElement = document.getElementById(carVideoPopId.value + '_parent')
          if (popElement) {
            popElement.style.left = position.left + 'px'
            popElement.style.top = position.top + 'px'
            popElement.style.position = 'absolute'
            popElement.style.zIndex = '1000'
          }
        }
      }, 100)
    })
    
    // 监听地图缩放和移动事件，更新弹框位置
    const mapInstance = lib.bmap.getInstance()
    if (mapInstance) {
      const updatePopPosition = () => {
        if (carVideoPopId.value && carMarker.value && carMarker.value.position) {
          updateCarVideoPopPosition(carMarker.value.position.lng, carMarker.value.position.lat)
        }
      }
      
      // 监听地图事件并保存处理器（只在用户操作地图时触发）
      const events = ['zoomend', 'moveend', 'dragend']
      events.forEach(eventType => {
        mapInstance.addEventListener(eventType, updatePopPosition)
        carVideoPopEventHandlers.value.push({ eventType, handler: updatePopPosition })
      })
      
      // 设置定时器更新弹框位置（确保弹框跟随车辆标记移动）
      // 使用较长的间隔，避免频繁更新导致位置跳变
      carVideoPopUpdateTimer.value = setInterval(() => {
        if (carVideoPopId.value && carMarker.value && carMarker.value.position) {
          updateCarVideoPopPosition(carMarker.value.position.lng, carMarker.value.position.lat)
        }
      }, 1000) // 1秒更新一次
    }
  }

  // 关闭车辆视频弹框
  const closeCarVideoPop = () => {
    if (carVideoPopId.value) {
      removeDialog('CarVideoPop')
      carVideoPopId.value = null
    }
    if (carVideoPopUpdateTimer.value) {
      clearInterval(carVideoPopUpdateTimer.value)
      carVideoPopUpdateTimer.value = null
    }
    // 移除地图事件监听器
    if (carVideoPopEventHandlers.value.length > 0) {
      const mapInstance = lib.bmap?.getInstance()
      if (mapInstance) {
        carVideoPopEventHandlers.value.forEach(({ eventType, handler }) => {
          try {
            mapInstance.removeEventListener(eventType, handler)
          } catch (error) {
            console.warn('移除地图事件监听器失败:', error)
          }
        })
      }
      carVideoPopEventHandlers.value = []
    }
  }

  // 更新车辆轨迹显示
  const updateCarTrack = (pointsToDraw = null) => {
    // 如果传入了要绘制的点，使用传入的点；否则使用所有轨迹点
    const points = pointsToDraw || carTrackPoints.value
    if (points.length === 0) return
    
    // 清除之前的线路和标记
    lib.bmap.removeByTag('CarTrackLine')
    lib.bmap.removeByTag('CarMarker')
    carMarker.value = null
    
    // 提取坐标点数组用于绘制线路
    // points 结构为 [{point: [lng, lat], monitorTime, ...}, ...]
    const coordinates = points.map((item) => {
      // 兼容新旧数据结构：如果是数组直接返回，如果是对象则返回 point 属性
      return Array.isArray(item) ? item : item.point
    })
    
    // 绘制线路
    if (coordinates.length > 1) {
      // 箭头图标
      const arrowIcon = '//mapopen-pub-jsapigl.bj.bcebos.com/svgmodel/Icon_road_green_arrow.png'
      
      // 箭头大小参数（可以根据需要调整，值越大箭头越大）
      const arrowWidth = 80  // 箭头宽度，建议范围：32-80
      const arrowHeight = 128 // 箭头高度，建议范围：64-128
      
      const style = {
        sequence: true, // 是否采用间隔填充纹理，必须设置为 true 才能显示箭头
        marginLength: 16, // 间隔距离，单位像素，箭头之间的间隔，值越小箭头越密集
        borderColor: 'rgba(27, 142, 236, .6)',
        borderWeight: 4, // 描边宽度，增加线条的粗细
        borderMask: true, // 是否受内部填充区域掩膜
        strokeWeight: 20, // 描边线宽度，主要控制线条粗细，值越大线条越粗
        strokeLineCap: 'square', // 描边线端头类型，可选'round', 'butt', 'square'
        strokeLineJoin: 'miter', // 描边线连接处类型，可选'miter', 'round', 'bevel'
        strokeColor: '#4BE6FF',
        strokeOpacity: 0.9,
        // 添加箭头纹理（必须配合 sequence: true 使用）
        strokeTextureUrl: arrowIcon,
        strokeTextureWidth: arrowWidth, // 箭头宽度
        strokeTextureHeight: arrowHeight // 箭头高度
      }
      
      lib.bmap.add({
        mapType: 'BLiner',
        tag: 'CarTrackLine',
        options: {
          enablePicked: false,
          autoSelect: false,
          style: style,
          // style: {
          //   borderColor: 'rgba(27, 142, 236, .6)',
          //   borderWeight: 2,
          //   strokeWeight: 5,
          //   strokeColor: '#4BE6FF'
          // },
          zIndex: 1
        },
        coordinates: coordinates
      })
    }
    
    // 在最后一个点显示车辆图标
    const lastItem = points[points.length - 1]
    if (lastItem) {
      // 兼容新旧数据结构
      const lastPoint = Array.isArray(lastItem) ? lastItem : lastItem.point
      if (lastPoint && lastPoint.length === 2) {
        // 先移除旧的标记
        if (carMarker.value) {
          lib.bmap.remove(carMarker.value)
        }
        
        // 获取地图实例，用于坐标转换
        const mapInstance = lib.bmap.getInstance()
        let pixel = null
        if (mapInstance) {
          try {
            const point = new BMapGL.Point(lastPoint[0], lastPoint[1])
            pixel = mapInstance.pointToPixel(point)
          } catch (error) {
            console.warn('获取像素坐标失败:', error)
          }
        }
        
        carMarker.value = {
          mapType: 'BMarker',
          tag: 'CarMarker',
          position: {
            lng: lastPoint[0],
            lat: lastPoint[1]
          },
          icon: {
            // imageUrl: getAssetsFile('MapIcon/carPoint.gif'), // 车辆图标路径，可根据实际情况修改
            imageUrl: getAssetsFile('ScreenMiddle/OverviewPage/wrj.png'), // 车辆图标路径，可根据实际情况修改
            size: { width: 152, height: 170 }
          },
          click: (e) => {
            // 点击车辆标记时显示视频弹框（回溯模式下不显示）
            const isRecall = lib.store().screen.process.isRecall
            if (!isRecall) {
              const clickPixel = e.pixel || pixel
              showCarVideoPop(lastPoint[0], lastPoint[1], clickPixel)
            }
          }
        }
        lib.bmap.add(carMarker.value)
        
        // 如果弹框已打开，更新弹框位置（回溯模式下关闭弹框）
        if (carVideoPopId.value) {
          const isRecall = lib.store().screen.process.isRecall
          if (isRecall) {
            closeCarVideoPop()
          } else {
            // 轨迹更新时，同步更新弹框位置，确保弹框跟随车辆标记移动
            updateCarVideoPopPosition(lastPoint[0], lastPoint[1])
          }
        }
      }
    }
  }

  // 启动车辆轨迹定时器
  const startCarTrack = () => {
    // 清除之前的定时器
    if (carTrackInterval.value) {
      clearInterval(carTrackInterval.value)
    }
    
    // 清除分批绘制定时器
    if (drawTrackInterval.value) {
      clearInterval(drawTrackInterval.value)
      drawTrackInterval.value = null
    }
    
    // 重置轨迹点和模拟数据索引
    carTrackPoints.value = []
    pendingTrackPoints.value = []
    mockTrackIndex.value = 0
    drawnTrackPointsCount.value = 0
    isFirstCarTrackLoad.value = true // 重置标志，确保会设置中心点
    
    // 立即执行一次
    // getCarTrackData()
    
    // 每5秒执行一次
    carTrackInterval.value = setInterval(() => {
      // getCarTrackData()
    }, 5000)
  }

  // 停止车辆轨迹定时器
  const stopCarTrack = () => {
    if (carTrackInterval.value) {
      clearInterval(carTrackInterval.value)
      carTrackInterval.value = null
    }
    
    // 清除分批绘制定时器
    if (drawTrackInterval.value) {
      clearInterval(drawTrackInterval.value)
      drawTrackInterval.value = null
    }
    
    // 关闭车辆视频弹框
    closeCarVideoPop()
    
    // 清除线路和标记
    lib.bmap.removeByTag('CarTrackLine')
    lib.bmap.removeByTag('CarMarker')
    carMarker.value = null
    
    // 清空轨迹点
    carTrackPoints.value = []
    pendingTrackPoints.value = []
    mockTrackIndex.value = 0
    drawnTrackPointsCount.value = 0
    isFirstCarTrackLoad.value = true // 重置标志，下次获取数据时重新设置中心点
  }

  // 生成回溯模拟轨迹数据
  const generateRecallMockTrackData = (dateTime, nowDateTime) => {
    // 使用当前地图中心点作为起点，生成一条模拟轨迹
    const startLng = center.value.lng || 121.56144104821945
    const startLat = center.value.lat || 31.21726303378706
    
    // 计算时间范围
    const startTime = dateTime ? new Date(`${dateTime} 00:00:00`).getTime() : new Date().getTime()
    const endTime = nowDateTime 
      ? new Date(nowDateTime).getTime() 
      : (dateTime ? new Date(`${dateTime} 23:59:59`).getTime() : new Date().getTime())
    const timeRange = endTime - startTime
    
    // 模拟一条行驶轨迹
    const mockPoints = []
    const totalPoints = 30 // 总共30个点
    
    // 根据时间范围计算应该显示多少个点
    const dayEndTime = dateTime ? new Date(`${dateTime} 23:59:59`).getTime() : new Date().getTime()
    const progress = nowDateTime ? (endTime - startTime) / (dayEndTime - startTime) : 1
    const currentPoints = Math.min(Math.floor(totalPoints * progress), totalPoints)
    
    // 模拟车牌号和设备编码
    const mockCarName = '沪DCK725' // 模拟车牌号
    const mockDeviceCode = 'UA800331480196' // 模拟设备编码
    
    for (let i = 0; i < currentPoints; i++) {
      // 生成一条弯曲的轨迹，模拟车辆行驶路径
      const pointProgress = i / totalPoints // 进度 0-1
      const angle = pointProgress * Math.PI * 2 // 生成一个圆形路径
      
      // 生成一条稍微弯曲的路径
      const offsetLng = (i * 0.001) + Math.sin(angle) * 0.0005 // 向东移动，带正弦波动
      const offsetLat = (i * 0.0005) + Math.cos(angle) * 0.0003 // 向北移动，带余弦波动
      
      // 根据时间范围计算时间戳
      const monitorTime = startTime + (timeRange * pointProgress)
      
      // 模拟速度和方向（后面的点才有这些字段）
      const mockData = {
        deviceCode: mockDeviceCode,
        latitude: startLat + offsetLat,
        longitude: startLng + offsetLng,
        monitorTime: monitorTime,
        name: mockCarName
      }
      
      // 后面的点添加方向和速度字段（模拟真实数据格式）
      if (i > 0) {
        mockData.direction = (angle * 180 / Math.PI) % 360 // 转换为角度
        mockData.speed = 0.05 + Math.random() * 0.1 // 模拟速度 0.05-0.15
      }
      
      mockPoints.push(mockData)
    }
    
    return {
      success: true,
      result: mockPoints
    }
  }

  // 处理回溯轨迹数据（统一处理真实数据和模拟数据）
  const processRecallTrackData = (resultList, nowDateTime) => {
    // 处理返回的数据格式：[{deviceCode, latitude, longitude, monitorTime, name, direction?, speed?}, ...]
    const list = Array.isArray(resultList) ? resultList : [resultList]
    
    // 按时间戳排序，确保轨迹点按时间顺序
    const sortedList = list.sort((a, b) => {
      const timeA = a.monitorTime || 0
      const timeB = b.monitorTime || 0
      return timeA - timeB
    })
    
    // 如果有 nowDateTime，只显示到该时间点的轨迹
    const filteredList = nowDateTime 
      ? sortedList.filter((item) => item.monitorTime <= new Date(nowDateTime).getTime())
      : sortedList
    
    // 过滤有效坐标并转换为百度坐标系
    const newPoints = filteredList
      .filter((item) => item.longitude && item.latitude)
      .map((item) => {
        // 坐标转换：接口返回的是 GCJ02 或 WGS84 坐标系，需要转换为百度坐标系
        const bd = gcj02tobd09(item.longitude, item.latitude)
        return {
          point: [bd[0], bd[1]],
          monitorTime: item.monitorTime,
          name: item.name,
          deviceCode: item.deviceCode,
          direction: item.direction,
          speed: item.speed
        }
      })
    
    // 清空之前的轨迹点，重新设置
    carTrackPoints.value = newPoints
    
    // 更新线路和车辆位置
    updateCarTrack()
    
    // 如果是第一次加载轨迹数据，将第一个点的经纬度设置为地图中心点
    if (isFirstCarTrackLoad.value && newPoints.length > 0) {
      const firstPoint = newPoints[0].point
      if (firstPoint && firstPoint.length === 2) {
        // 使用 nextTick 确保视图更新完成，然后延迟执行确保图层已渲染
        nextTick(() => {
          setTimeout(() => {
            setMapCenterToFirstPoint(firstPoint)
          }, 1000)
        })
      }
    }
  }

  // 重新获取轨迹数据（统一处理实时模式和回溯模式）
  const refreshCarTrackData = () => {
    const projectId = lib.store().screen.projectId
    if (!projectId || screen.activePage !== 'OverviewPage') {
      return
    }
    
    // 先清除之前的轨迹
    lib.bmap.removeByTag('CarTrackLine')
    lib.bmap.removeByTag('CarMarker')
    carTrackPoints.value = []
    carMarker.value = null
    stopCarTrack()
    
    // 延迟启动，确保地图已初始化
    setTimeout(() => {
      // 判断是回溯模式还是实时模式
      const isRecall = lib.store().screen.process.isRecall
      const dateTime = lib.store().screen.process.dateTime
      
      if (isRecall && dateTime) {
        // 回溯模式：使用 getCarTrackDataByRecall
        const baseTimestamp = 1767842422000
        // const baseTimestamp = 1767801600000
        const nowDateTime = lib.store().screen.process.nowDateTime || '2026-01-08 00:00:00'
        const nowDateTimeStartTime = '2026-01-08 00:00:00'
        
        let convertedNowDateTime = nowDateTime
        if (nowDateTime) {
          try {
            const nowDateTimeStartTimestamp = moment(nowDateTimeStartTime).valueOf()
            const nowTimestamp = moment(nowDateTime).valueOf()
            const timeDiff = nowTimestamp - nowDateTimeStartTimestamp
            const convertedTimestamp = baseTimestamp + timeDiff
            convertedNowDateTime = moment(convertedTimestamp).format('YYYY-MM-DD HH:mm:ss')
          } catch (error) {
            console.error('时间转换错误:', error)
          }
        }
        getCarTrackDataByRecall(baseTimestamp, convertedNowDateTime)
      } else {
        // 实时模式：启动实时轨迹追踪
        startCarTrack()
      }
    }, 500)
  }

  // 根据回溯时间获取历史轨迹数据
  const getCarTrackDataByRecall = async (dateTime, nowDateTime) => {
    try {
      // 接口参数：deviceCode 写死，startDate 和 endDate 根据回溯时间动态生成
      if (!dateTime) {
        console.warn('没有回溯日期，跳过轨迹获取')
        return
      }
      
      // 格式化时间：dateTime 格式为 YYYY-MM-DD，需要转换为 YYYY-MM-DD HH:mm:ss
      // const startDate = `${dateTime} 11:20:00`
      // const startDate = moment(nowDateTime).format('YYYY-MM-DD')+` 00:00:00`
      // 修改时间差
      const startDate = moment(nowDateTime).format('YYYY-MM-DD')+` 11:20:00`
      // nowDateTime 如果存在，使用它；否则使用当天的 23:59:59
      const endDate = nowDateTime 
        ? moment(nowDateTime).format('YYYY-MM-DD HH:mm:ss')
        : `${dateTime} 23:59:59`
      // const endDate = nowDateTime 
      //   ? moment(nowDateTime).format('YYYY-MM-DD HH:mm:ss')
      //   : `${dateTime} 23:59:59`
      
      const params = {
        deviceCode: "8UUXN8E00A0KJ7",
        startDate: startDate,
        endDate: endDate
        // startDate: '2026-01-08 11:20:18',
        // endDate: '2026-01-09 11:20:00'
      }
      
      let response = null
      try {
        // 尝试调用真实接口
        response = await lib.api.structureApi.getCarLocateHisByCarPlateList(params)
      } catch (error) {
        // 如果接口返回404或其他错误，使用模拟数据
        console.warn('回溯接口调用失败，使用模拟数据:', error)
        response = generateRecallMockTrackData(dateTime, nowDateTime)
      }
      
      // 如果接口返回失败，也使用模拟数据
      if (!response || !response.success) {
        console.warn('回溯接口返回失败，使用模拟数据')
        response = generateRecallMockTrackData(dateTime, nowDateTime)
      }
      
      if (response.success && response.result && response.result.length > 0) {
        // 使用统一的数据处理函数
        processRecallTrackData(response.result, nowDateTime)
      }
      
    } catch (error) {
      // 如果所有尝试都失败，使用模拟数据
      console.error('获取回溯车辆轨迹失败，使用模拟数据:', error)
      const mockResponse = generateRecallMockTrackData(dateTime, nowDateTime)
      if (mockResponse.success && mockResponse.result && mockResponse.result.length > 0) {
        processRecallTrackData(mockResponse.result, nowDateTime)
      }
    }
  }

  onMounted(() => {
    lib.bmap = new lib.MyBMap(refBMapContainer)
    // 处理cesium
    // nextTick(() => {
    //   window.__Cesium = RefCim.value.__Cesium // 获取Cesium实例并挂载到window以供全局使用
    //   // 地图颜色
    //   __Cesium.addTdtMap({
    //     name: 'suit-China',
    //     saturation: 0.6
    //   })
    //   // 设置默认中心点和层级
    //   __Cesium.centerAndZoom(center.value, 12)

    //   // 加载
    //   tileset = __Cesium.add3DTileset({
    //     url: `./wg3dtiles/tileset.json`,
    //     maximumScreenSpaceError: 1
    //     // color: "rgba(67, 165, 236, 1)",
    //   })
    //   __Cesium.viewer.flyTo(tileset)
    // })
    getStructureList()
    getProjectList()    // 地图初始化后，延迟设置初始倾斜角度
    setTimeout(() => {
      setMapTilt(screen.tilt)
    }, 500)
    // 启动车辆轨迹（可根据实际需求决定是否自动启动）
    // startCarTrack()
  })

  onBeforeUnmount(() => {
    // 组件卸载时清除定时器
    stopCarTrack()
    closeCarVideoPop()
    if (recallTrackTimer) {
      clearTimeout(recallTrackTimer)
      recallTrackTimer = null
    }
  })

  const intervalDisease = ref(null) // 病害撒点
  // 清除病害撒点
  const clearIntervalDisease = () => {
    clearInterval(intervalDisease.value)
    intervalDisease.value = null
  }

  // 巡检范围是否选中
  watch(
    () => lib.store().storeScreenOverView.scopeOfInspection,
    (item) => {
      if (item) {
        getStructureList('green')
        getProjectList('green')
      }
      if (item === null) {
        getStructureList() // 撒路格
        getProjectList()
      }
    }
  )
  watch(
    () => lib.store().screen.projectId,
    (value) => {
      if (value) {
        lib.request.cancelAllRequests?.(true)
      }

      // setTimeout(() => {
      // if (value == 58) {
      //   lib.bmap && lib.bmap.flyTo(121.57552676729799, 31.235848438233923, 16)
      // }
      // if (value == 59) {
      //   lib.bmap && lib.bmap.flyTo(121.5441576502074, 31.2171084849294, 16)
      // }
      // if (value == 60) {
      //   lib.bmap && lib.bmap.flyTo(121.55777596173866, 31.214390764258695, 16)
      // }
      // if (value == 61) {
      //   lib.bmap && lib.bmap.flyTo(121.56348918478204, 31.202530560673587, 16)
      // }
      // if (value == 102 || !value) {
      //   lib.bmap && lib.bmap.flyTo(121.56144104821945, 31.21726303378706, 16)
      // }
      // if (value == 103) {
      //   // 临港大屏
      //   lib.bmap && lib.bmap.flyTo(121.82896032761614, 30.884759839099814, 15)
      // }
      // if (value == 104) {
      //   // 嘉善
      //   lib.bmap && lib.bmap.flyTo(120.90402055874254, 30.92720714679261, 14)
      // }
      // // 这个是产品给找的成都三种坐标
      // // BD09坐标系：104.07376,30.614701
      // // GCJ02坐标系：104.06726468663695,30.60865388009499
      // // WGS84坐标系：104.06475673232218,30.611093638783718

      // if (value == 105) {
      //   // 成都武侯区片区
      //   lib.bmap && lib.bmap.flyTo(104.07376, 30.614701, 14)
      // }
      // if (value == 106) {
      //   // 成都二环高架项目
      //   lib.bmap && lib.bmap.flyTo(104.07376, 30.614701, 14)
      // }
      // }, 1000)
      // getStructureList() // 撒路格
      removeDialog('PlanDetail') // 关闭工单详情弹框
      getProjectList()
      // 病害状态下
      if (screen.activePage == 'DiseasePage') {
        // 先取消正在进行的病害请求
        cancelDiseaseApi()
        // 清除病害撒点
        removeDialog('DiseaseDetails')
        lib.bmap.removeByTag(lib.enums.TagEnum.DiseasePoints)
      }

      // 项目ID改变时，停止之前的轨迹追踪，启动新的轨迹追踪
      if (value) {
        // stopCarTrack() // 先停止之前的轨迹追踪
        // // 延迟启动，确保地图已初始化
        // setTimeout(() => {
        //   startCarTrack()
        // }, 500)
        if (screen.activePage == 'OverviewPage') {
          refreshCarTrackData()
        }
      } else {
        // 如果没有项目ID，停止轨迹追踪
        stopCarTrack()
      }
    },
    {
      immediate: true
    }
  )
  watch(
    () => screen.activePage,
    (value, oldValue) => {
      // 切换页面时，立即清除所有病害撒点（无论从哪个页面切换到哪个页面）
      // 这样可以避免快速切换时，旧页面的撒点残留
      if (oldValue !== undefined && oldValue !== value) {
        // 先取消所有正在进行的病害相关请求
        cancelDiseaseApi()
        // 立即清除所有病害撒点（概览页和病害页的）
        lib.bmap.removeByTag('diseasePointOverView')
        lib.bmap.removeByTag(lib.enums.TagEnum.DiseasePoints)
        removeDialog('DiseaseDetails')
        removeDialog('DiseasePop')
      }
      
      // 概览页
      if (value == 'OverviewPage') {
        // 切换到概览页时，重新获取轨迹数据
        refreshCarTrackData()
      }
      if (value != 'OverviewPage') {
        // 不等于概览页要清除设备弹框
        removeDialog('PlanDetail')
        // 清除车辆轨迹线和标记
        lib.bmap.removeByTag('CarTrackLine')
        lib.bmap.removeByTag('CarMarker')
        carMarker.value = null
        // 停止车辆轨迹定时器
        stopCarTrack()
        // 清除概览页的病害撒点（双重保险）
        lib.bmap.removeByTag('diseasePointOverView')
      }
      // 病害页
      if (value == 'DiseasePage') {
        // 切换到病害页时，清除概览页的撒点
        lib.bmap.removeByTag('diseasePointOverView')
      }
      if (value != 'DiseasePage') {
        // 先取消正在进行的病害请求，防止请求返回后继续撒点
        cancelDiseaseApi()
        // 清除病害撒点（双重保险）
        removeDialog('DiseaseDetails')
        lib.bmap.removeByTag(lib.enums.TagEnum.DiseasePoints)
      }

      if (value !== 'EvaluatePage') {
        showRight.value = true
      }
    }
  )
  watch(
    () => [lib.store().screen.yearMonthValue, lib.store().screen.projectId, lib.store().screen.selectedRoadType],
    () => {
      setLineEvaluate()
      // if (value == '2024-06') {
      //   setLineEvaluate('2024-06')
      // } else {
      //   setLineEvaluate('2024-07')
      // }
    },
    {
      immediate: true
    }
  )

  watch(
    () => [lib.store().screen.projectId, lib.store().screen.selectedRoadType],
    () => {
      getStructureList() // 撒路格
      getProjectList()
    },
    {
      immediate: true
    }
  )
  const showHideBtnRight = computed(() => {
    return ['EvaluatePage'].includes(screen.activePage)
  })

  // 监听时空回溯状态
  watch(
    () => lib.store().screen.process.dateTime,
    (dateTime) => {
      if (dateTime) {
        // 有时空回溯时间，停止实时轨迹定时器
        stopCarTrack()
        // 清除当前轨迹
        lib.bmap.removeByTag('CarTrackLine')
        lib.bmap.removeByTag('CarMarker')
        carTrackPoints.value = []
        mockTrackIndex.value = 0
      } else {
        // 没有时空回溯时间，如果项目ID存在，重新启动实时轨迹
        if (lib.store().screen.projectId) {
          setTimeout(() => {
            startCarTrack()
          }, 500)
        }
      }
    }
  )

  // 监听时空回溯播放进度，更新历史轨迹
  watch(
    () => [lib.store().screen.process.isRecall, lib.store().screen.process.dateTime, lib.store().screen.process.nowDateTime],
    ([isRecall, dateTime, nowDateTime]) => {
      if (isRecall && dateTime) {
        // 清除之前的定时器
        if (recallTrackTimer) {
          clearTimeout(recallTrackTimer)
        }
        // 防抖处理，避免频繁调用接口
        recallTrackTimer = setTimeout(() => {
          // 在回溯模式下，根据当前播放时间更新轨迹
          // 基准时间戳（2026-01-09 11:20:02 左右）
          const baseTimestamp = 1767842422000
          // const baseTimestamp = 1767801600000 //修改时间差值 1月8号0点0分0秒
          // nowDateTime 的起始时间（2026-01-08 00:00:00），对应基准时间戳的开始点
          const nowDateTimeStartTime = '2026-01-08 00:00:00'
          
          // 计算转换后的 nowDateTime
          let convertedNowDateTime = nowDateTime
          if (nowDateTime) {
            try {
              // 计算从 nowDateTimeStartTime 到 nowDateTime 的时间差（毫秒）
              const nowDateTimeStartTimestamp = moment(nowDateTimeStartTime).valueOf()
              const nowTimestamp = moment(nowDateTime).valueOf()
              
              // 计算时间差（毫秒）
              const timeDiff = nowTimestamp - nowDateTimeStartTimestamp
              
              // 将时间差加到基准时间戳上，得到转换后的时间戳
              const convertedTimestamp = baseTimestamp + timeDiff
              
              // 转换为日期字符串格式：YYYY-MM-DD HH:mm:ss
              convertedNowDateTime = moment(convertedTimestamp).format('YYYY-MM-DD HH:mm:ss')
              
              console.log('时间转换:', {
                原始: nowDateTime,
                起始时间: nowDateTimeStartTime,
                时间差毫秒: timeDiff,
                转换后: convertedNowDateTime,
                基准时间戳: baseTimestamp,
                基准时间: moment(baseTimestamp).format('YYYY-MM-DD HH:mm:ss')
              })
            } catch (error) {
              console.error('时间转换错误:', error)
              convertedNowDateTime = nowDateTime
            }
          }
          
          getCarTrackDataByRecall(baseTimestamp, convertedNowDateTime)
          // getCarTrackData()
        }, 500)
      } else if (!isRecall) {
        // 退出回溯模式，清除定时器
        if (recallTrackTimer) {
          clearTimeout(recallTrackTimer)
          recallTrackTimer = null
        }
      }
    },
    {
      immediate: true
    }
  )
</script>
<style lang="scss" scoped>
  .Screen {
    $m-t: 152px; // 距离上方高度

    position: relative;
    width: $screen-width;
    height: $screen-height;
    overflow: hidden;
    background: #00223a;
    #map-container {
      position: absolute;
      inset: 0;
      z-index: 1;
      width: 100%;
    }

    // background: #000000;
    .screen-movable-area {
      position: absolute;
      top: $m-t;
      right: 0;
      left: 0;
      z-index: 999;
      display: flex;
      pointer-events: none;
      .screen-movable-area-main {
        position: relative;
        flex: 1;
        height: 0;
        pointer-events: auto;
      }
      .left-pannel {
        transition: all 0.5s;
        &.show {
          margin-left: 0;
        }
      }
      .right-pannel {
        transition: all 0.5s;
        &.show {
          margin-right: 0;
        }
      }
      .show-hide-btn {
        position: absolute;
        top: 664px;
        width: 24px;
        height: 80px;
        cursor: pointer;
        &.show-hide-btn-left {
          left: 0;
        }
        &.show-hide-btn-right {
          right: 0;
        }
      }
    }
  }
</style>
