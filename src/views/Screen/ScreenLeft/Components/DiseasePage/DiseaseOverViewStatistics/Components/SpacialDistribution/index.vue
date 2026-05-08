<template>
  <div class="spacial-distribution-three">
    <TitleBar>病害空间分布</TitleBar>
    <img
      class="back-image"
      cursor-pointer
      v-if="explorationLevel == 3"
      @click="handleBack"
      src="@/assets/ScreenLeft/Components/DiseasePage/DiseaseClass/back.png" />
    <MyChart ref="myChartRef" width="805px" height="600px" :option="options"></MyChart>
  </div>
</template>

<script setup lang="tsx">
  import { reactive, ref } from 'vue'
  import moment from 'moment'

  import TitleBar from '../TitleBar/index.vue'
  import MyChart from '@/components/MyChart/index.vue'

  // import { gcj02tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
  import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
  import lib from '@/utils/lib'
  const dataList = ref([])
  const myChartRef = ref(null)
  const explorationLevel = ref(1) // 点击的层级
  const roadId = ref(null) // 点击的路的id
  const yAxisRoadId = ref(null) // 点击y轴文字路段id
  const options = computed(() => {
    return {
      dataZoom: [
        {
          type: 'inside',
          startValue: dataList.value.length - 1,
          endValue: dataList.value.length - 3,
          minValueSpan: 3,
          maxValueSpan: 3,
          yAxisIndex: [0],
          zoomOnMouseWheel: false, // 关闭滚轮缩放
          moveOnMouseWheel: true, // 开启滚轮平移
          moveOnMouseMove: true // 鼠标移动能触发数据窗口平移
        },
        {
          type: 'slider',
          realtime: true,

          startValue: dataList.value.length - 1,
          endValue: dataList.value.length - 3,
          width: '10',
          height: '80%',
          yAxisIndex: [0], // 控制y轴滚动
          backgroundColor: 'rgb(19, 63, 100)', // 组件的背景颜色
          fillerColor: '#2A9CFC', // 选中范围的填充颜色。
          borderColor: 'rgb(19, 63, 100)', // 边框颜色
          handleSize: 0, // 两边手柄尺寸
          showDataShadow: false, // 是否显示数据阴影 默认auto
          showDetail: false, // 拖拽时是否展示滚动条两侧的文字
          top: '2%',
          // bottom: '20%',
          right: '0'
        }
      ],
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        textStyle: {
          color: '#fff',
          fontSize: 18
        }
      },
      legend: {
        textStyle: { fontSize: 24, color: '#fff', borderRadius: 0 },
        itemGap: 34,
        itemWidth: 26,
        itemHeight: 26
      },
      grid: {
        left: explorationLevel.value == 1 ? '20%' : '30%'
      },
      xAxis: {
        type: 'value',
        minInterval: 1,
        splitLine: {
          show: true, // 确保分割线显示
          lineStyle: {
            color: '#fff', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
            width: 1, // 分割线的宽度
            type: 'dashed' // 分割线的类型，默认为实线
          }
        },
        axisLine: {
          lineStyle: {
            type: 'dashed',
            color: '#0C4154'
          }
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: '#fff',
          fontSize: 28,
          interval: 0,
          margin: 16
        }
      },
      yAxis: {
        type: 'category',
        triggerEvent: true,
        // data: ['黑松路', '芳甸路', '金松路', '锦和路', '长柳路'],
        // data: dataList.value.map(item => item.name).reverse(),
        data: JSON.parse(JSON.stringify(dataList.value))
          .map((item: any) => {
            item.value = item.name
            return item
          })
          .reverse(),
        axisLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
            color: '#0C4154'
          }
        },
        axisLabel: {
          color: '#fff',
          fontSize: 28,
          interval: 0,
          margin: 13,
          formatter: function (value) {
            if (value.length > 8) {
              return value.substring(0, 8) + '...'
            }
            return value
          }
        }
      },
      series: [
        {
          data: JSON.parse(JSON.stringify(dataList.value))
            .map((item: any) => {
              item.value = item.count
              return item
            })
            .reverse(),
          barWidth: '24px',
          label: {
            show: true,
            position: 'right',
            color: '#FFFFFF', // 柱状图标签颜色
            fontSize: 24,
            fontStyle: 'bold',
            align: 'center',
            offset: [15, 3]
          },
          itemStyle: {
            borderRadius: [0, 20, 20, 0], // （顺时针左上，右上，右下，左下）
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#0d60ce75' // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#31DCFF' // 100% 处的颜色
                }
              ]
            }
          },
          type: 'bar',
          name: '病害数量'
        }
      ]
    }
  })
  // 点击返回按钮
  const handleBack = () => {
    explorationLevel.value = 1
    roadId.value = null
    lib.store().screen.diseaseRoadId = null // 清空store中存储的病害路格id，用于病害类型统计图重画
    lib.store().screen.diseaseRoadTreeLevel = null // 清空store中存储的病害路格层级，用于病害类型统计图重画
    spaceDistributionApi()
    lib.bmap.removeByTag('ProjectLineLight')
  }
  // 请求数据
  const spaceDistributionApi = () => {
    const params = {
      typeCode: lib.store().storeScreenDiseasePageStore.typeCode, // sum (累计病害总数) ，today (今日病害总数)
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : [],
      explorationLevel: explorationLevel.value,
      professionType: 'sz',
      markCommonlyUsed: true,
      assetTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.assetTypeId, // 资产类型
      assetStandardConfigId: lib.store().storeScreenDiseasePageStore.formDataTop.assetStandardConfigId, // 资产标准类型
      startDate: `${lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[0]}-01 00:00:00`,
      endDate: moment(lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[1]).endOf('month').format('YYYY-MM-DD 23:59:59'),
      // diseaseTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeId, // 病害类型
      diseaseTypeids: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeids, // 病害类型
      structureId: roadId.value
    }
    lib.api.bigScreenDiseaseApi.spaceDistribution(params).then((res: any) => {
      if (res.success) {
        dataList.value = res.result
      }
    })
  }

  // 获取路格高亮路段
  const structureResourceListApi = () => {
    const params = {
      id: yAxisRoadId.value,
      treeLevel: 4
    }
    lib.api.overViewPageApi.structureResourceList({ params }).then((res: any) => {
      if (res.success) {
        const list = res.result.list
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
        setLineLight(list)
      }
    })
  }
  // 对应路格高亮
  const setLineLight = (list: Array<any>) => {
    if (!list.length) return
    let lineData = []
    list.forEach((item: any) => {
      let obj = {
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: JSON.parse(item.coordinateBaidu)[0]
        }
      }
      lineData.push(obj)
    })
    lib.bmap.add({
      mapType: 'BLiner',
      tag: 'ProjectLineLight',
      options: {
        enablePicked: false,
        autoSelect: false,
        style: {
          borderColor: 'rgba(27, 142, 236, .6)',
          borderWeight: 2,
          strokeWeight: 10,
          strokeColor: 'blue'
        }
      },
      layerData: {
        type: 'FeatureCollection',
        features: lineData
      }
    })
  }
  onMounted(() => {
    lib.store().storeScreenDiseasePageStore.diseaseParams.structureId = null
    const echValue = myChartRef.value.getInstance()
    echValue.on('click', (params: any) => {
      const { dataIndex } = params
      if (params.componentType == 'series') {
        if (explorationLevel.value == 1) {
          explorationLevel.value = 3
          roadId.value = params.data.id
          spaceDistributionApi()
        }
      } else if (params.componentType == 'yAxis') {
        // 点击y轴文字
        const titleItem = dataList.value.find((item) => item.name == params.value)

        lib.store().screen.diseaseRoadId = titleItem.id
        lib.store().screen.diseaseRoadTreeLevel = titleItem.treeLevel
        lib.bmap.removeByTag('ProjectLineLight') // 清空路段高亮
        lib.store().storeScreenDiseasePageStore.diseaseParams.structureId = null
        options.value.yAxis.data.map((item: any) => {
          item.textStyle = {}
          return item
        })
        if (yAxisRoadId.value == titleItem.id) {
          yAxisRoadId.value = null
          options.value.yAxis.data[dataIndex].textStyle = {}
          echValue.setOption(options.value)

          lib.store().screen.diseaseRoadId = null
          lib.store().screen.diseaseRoadTreeLevel = null
          return
        }
        if (titleItem) {
          lib.store().storeScreenDiseasePageStore.diseaseParams.structureId = titleItem.id
          options.value.yAxis.data[dataIndex].textStyle = {
            color: '#00f6ff'
          }
          yAxisRoadId.value = titleItem.id
          structureResourceListApi() // 路段高亮
        }
        echValue.setOption(options.value)
      }
    })
  })
  onUnmounted(() => {
    lib.bmap.removeByTag('ProjectLineLight')
  })
  const arrParams = [
    () => lib.store().screen.projectId,
    () => lib.store().storeScreenDiseasePageStore.formDataTop,
    () => lib.store().storeScreenDiseasePageStore.typeCode // 病害总览code
  ]
  watch(
    arrParams,
    (value) => {
      handleBack()
    },
    {
      immediate: true,
      deep: true
    }
  )
</script>

<style scoped lang="scss">
  .spacial-distribution-three {
    position: relative;
    .back-image {
      position: absolute;
      top: 20px;
      right: 0;
      display: inline-block;
    }
  }
</style>
