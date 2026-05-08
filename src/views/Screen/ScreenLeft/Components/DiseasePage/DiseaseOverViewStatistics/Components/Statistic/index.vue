<template>
  <div class="disease-statistic-two">
    <TitleBar>病害类型统计</TitleBar>
    <MyChart ref="myChartRef" class="chart" width="840px" height="600px" :option="options"></MyChart>
  </div>
</template>

<script setup>
  import { ref, computed, watch } from 'vue'
  import * as echarts from 'echarts'
  import moment from 'moment'

  import TitleBar from '../TitleBar/index.vue'
  import MyChart from '@/components/MyChart/index.vue'

  import lib from '@/utils/lib'
  const myChartRef = ref(null)
  const dataList = ref([])
  const options = computed(() => {
    const colors = [
      {
        left: [
          { offset: 0, color: '#21D1FF' },
          { offset: 1, color: 'rgba(6,38,165,0.17)' }
        ],
        right: [
          { offset: 0, color: 'rgba(38, 218, 255, 1)' },
          { offset: 1, color: 'rgba(15, 39, 197, 0)' }
        ],
        top: '#82CDFF',
        legend: '#00F5FF'
      },
      {
        left: [
          { offset: 0, color: 'rgba(33, 255, 127, 1)' },
          { offset: 1, color: 'rgba(24, 165, 6, 0.17)' }
        ],
        right: [
          { offset: 0, color: 'rgba(38, 255, 180, 1)' },
          { offset: 1, color: 'rgba(15, 197, 78, 0)' }
        ],
        top: '#82FFC1',
        legend: '#20FB7C'
      },
      {
        left: [
          { offset: 0, color: 'rgba(219, 255, 123, 1)' },
          { offset: 1, color: 'rgba(128, 165, 6, 0.17)' }
        ],
        right: [
          { offset: 0, color: 'rgba(205, 255, 38, 1)' },
          { offset: 1, color: 'rgba(155, 197, 15, 0)' }
        ],
        top: '#E6FF95',
        legend: '#D9FF77'
      },
      {
        left: [
          { offset: 0, color: 'rgba(255, 221, 33, 1)' },
          { offset: 1, color: 'rgba(165, 141, 6, 0.17)' }
        ],
        right: [
          { offset: 0, color: 'rgba(255, 213, 38, 1)' },
          { offset: 1, color: 'rgba(197, 162, 15, 0)' }
        ],
        top: '#FFDD82',
        legend: '#FFE12F'
      },
      {
        left: [
          { offset: 0, color: 'rgba(144, 33, 255, 1)' },
          { offset: 1, color: 'rgba(86, 6, 165, 0.17)' }
        ],
        right: [
          { offset: 0, color: 'rgba(222, 38, 255, 1)' },
          { offset: 1, color: 'rgba(176, 15, 197, 0)' }
        ],
        top: '#E782FF',
        legend: '#DC38FF'
      }
    ]

    const seriesData = dataList.value.reduce((total, item, index, arr) => {
      const indexes = index + 1
      const dataLeft = []
      const dataRight = []
      const dataTop = []
      for (let i = 0; i < indexes; i++) {
        if (i == index) {
          dataLeft.push({
            value: item.count,
            name: item.name,
            itemStyle: {
              color: {
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                type: 'linear',
                colorStops: colors[index % 5].left
              }
            }
          })
          dataRight.push({
            value: item.count,
            name: item.name,
            itemStyle: {
              color: {
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                type: 'linear',
                colorStops: colors[index % 5].right
              }
            }
          })
          dataTop.push(item.count)
        } else {
          dataLeft.push(null)
          dataRight.push(null)
          dataTop.push(null)
        }
      }
      const arrList = [
        {
          type: 'bar',
          barWidth: 20,
          itemStyle: {
            color: colors[index % 5].legend
          },
          data: dataLeft,
          stack: '1',
          name: item.name
        },
        {
          type: 'bar',
          barWidth: 18,
          itemStyle: {
            color: {
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              type: 'linear',
              colorStops: [
                {
                  offset: 0,
                  color: '#269AFF'
                },
                {
                  offset: 1,
                  color: 'rgba(15,39,197,0)'
                }
              ]
            }
          },
          barGap: '0%',
          data: dataRight,
          stack: '2',
          name: item.name
        },
        {
          data: dataTop,
          type: 'pictorialBar',
          symbolPosition: 'end',
          symbol: 'diamond',
          symbolOffset: [0, '-50%'],
          symbolSize: [38, 10],
          color: colors[index % 5].top,
          label: {
            show: true,
            position: 'top',
            color: '#ffffff',
            fontSize: 24,
            fontWeight: 'bold'
          },
          z: 10,
          name: item.name
        }
      ]
      total = [...total, ...arrList]
      return total
    }, [])
    return {
       dataZoom: dataList.value.length > 4
        ? [
            {
              type: 'slider',
              show: true,
              xAxisIndex: [0],
              start: 0, // 初始显示范围：0%
              end: (4 / dataList.value.length) * 100, // 显示前5条数据
              height: 20,
              bottom: 10,
              // handleIcon:
              //   'path://M30.9,53.2C16.8,53.2,5.3,41.7,5.3,27.6S16.8,2,30.9,2C45,2,56.4,13.5,56.4,27.6S45,53.2,30.9,53.2z M30.9,3.5C17.6,3.5,6.8,14.4,6.8,27.6c0,13.2,10.8,24.1,24.1,24.1C44.2,51.7,55,40.8,55,27.6C54.9,14.4,44.1,3.5,30.9,3.5z M36.9,35.8c0,0.6-0.4,1-1,1H26.8c-0.6,0-1-0.4-1-1V19.4c0-0.6,0.4-1,1-1h9.2c0.6,0,1,0.4,1,1V35.8z',
              handleSize: '80%',
              handleStyle: {
                color: '#00F5FF',
                borderColor: '#00F5FF'
              },
              textStyle: {
                color: '#fff',
                fontSize: 14
              },
              borderColor: '#00F5FF',
              fillerColor: 'rgba(0, 245, 255, 0.2)',
              dataBackground: {
                lineStyle: {
                  color: '#00F5FF'
                },
                areaStyle: {
                  color: 'rgba(0, 245, 255, 0.1)'
                }
              },
              selectedDataBackground: {
                lineStyle: {
                  color: '#00F5FF'
                },
                areaStyle: {
                  color: 'rgba(0, 245, 255, 0.3)'
                }
              }
            },
            {
              type: 'inside',
              xAxisIndex: [0],
              start: 0,
              end: (4 / dataList.value.length) * 100
            }
          ]
        : [],
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        textStyle: {
          color: '#fff',
          fontSize: 18
        }
      },
      legend: {
        textStyle: { fontSize: 24, color: '#fff', borderRadius: 0 },
        orient: 'vertical',
        right: '0px',
        bottom: '60px',
        itemGap: 34,
        itemWidth: 26,
        itemHeight: 26,
        width: 100, // 设置图例的固定宽度
        formatter: function (name) {
          return echarts.format.truncateText(name, 140, 10, '...')
        },
        tooltip: {
          show: true,
          trigger: 'item'
        }
      },
      grid: {
        width: '70%',
        bottom:'20%'
      },
      xAxis: {
        data: dataList.value.map((item) => item.name),
        axisTick: {
          alignWithLabel: true
        },
        nameTextStyle: {
          color: '#82b0ec'
        },
        axisLine: {
          show: false,
          lineStyle: {
            color: '#82b0ec'
          }
        },
        splitLine: {
          show: false
        },
        axisLabel: {
          textStyle: {
            color: '#fff',
            fontSize: 28,
            fontFamily: 'Alibaba PuHuiTi'
          },
          margin: 18,
          rotate: 45,
          interval: 0, // 强制显示所有标签
          formatter: function (value) {
            if (value.length > 4) {
              return value.substring(0, 4) + '...'
            }
            return value
          }
          // formatter: function (value) {
          //   // 强制全部展示，不截断
          //   return value
          // }
        }
      },
      yAxis: {
        type: 'value',
        name: '',
        // minInterval: 20,
        // max: 100,
        splitLine: {
          lineStyle: {
            color: '#A7CCFF',
            type: 'dashed',
            dashOffset: 0
          }
        },
        axisLabel: {
          show: true,
          textStyle: {
            color: '#92C9FF',
            fontSize: 26,
            fontFamily: 'Alibaba PuHuiTi'
          }
        }
      },
      series: seriesData
    }
  })
  // 获取病害分类
  const diseaseTypeAnalysis = () => {
    const params = {
      typeCode: lib.store().storeScreenDiseasePageStore.typeCode, // sum (累计病害总数) ，today (今日病害总数)
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : [],
      professionType: 'sz',
      // diseaseTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeId,
      diseaseTypeids: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeids,
      assetTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.assetTypeId,
      assetStandardConfigId: lib.store().storeScreenDiseasePageStore.formDataTop.assetStandardConfigId, // 资产标准类型
      startDate: `${lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[0]}-01 00:00:00`,
      endDate: moment(lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[1]).endOf('month').format('YYYY-MM-DD 23:59:59')
    }
    if (lib.store().screen.diseaseRoadId) {
      params.treeLevel = lib.store().screen.diseaseRoadTreeLevel
      params.structureResourceId = lib.store().screen.diseaseRoadId
    }
    lib.api.bigScreenDiseaseApi.diseaseTypeAnalysis(params).then((res) => {
      if (res.success && res.result.list) {
        dataList.value = res.result.list
      } else {
        dataList.value = []
      }
    })
  }

  const arrParams = [
    () => lib.store().screen.projectId,
    () => lib.store().storeScreenDiseasePageStore.typeCode, // 病害总览code
    () => lib.store().storeScreenDiseasePageStore.formDataTop,
    () => lib.store().screen.diseaseRoadId
  ]
  watch(
    arrParams,
    (value) => {
      diseaseTypeAnalysis()
    },
    {
      immediate: true,
      deep: true
    }
  )
</script>

<style scoped lang="scss">
  .disease-statistic-two {
    // 病害类型统计容器样式
  }
</style>
