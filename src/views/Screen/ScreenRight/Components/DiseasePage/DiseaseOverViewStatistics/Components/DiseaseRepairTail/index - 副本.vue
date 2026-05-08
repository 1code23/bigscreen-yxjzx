<template>
  <div class="disease-repair-tail-right">
    <TitleBar>病害修复跟踪</TitleBar>
    <MyChart ref="myChartRef" class="chart" width="840px" height="530px" :option="options"></MyChart>
    <img class="chart-bottom-img" style="z-index: -1" src="@/assets/ChartImg/chart-bottom.png" />
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  import TitleBar from '../TitleBar/index.vue'
  import MyChart from '@/components/MyChart/index.vue'

  import lib from '@/utils/lib'
  const myChartRef = ref(null)
  const selectedData = ref({
    data: [],
    title: []
  })
  const options = computed(() => {
    const colors = [
      {
        left: [
          { offset: 0, color: 'rgba(48, 255, 213, 1)' },
          { offset: 1, color: 'rgba(2, 132, 105, 0.49)' }
        ],
        right: [
          { offset: 0, color: 'rgba(38, 218, 255, 1)' },
          { offset: 1, color: 'rgba(0, 94, 84, 0.44)' }
        ],
        top: '#82CDFF',
        legend: '#2DF4CC'
      },
      {
        left: [
          { offset: 0, color: 'rgba(255, 220, 48, 1)' },
          { offset: 1, color: 'rgba(152, 84, 16, 0.49)' }
        ],
        right: [
          { offset: 0, color: 'rgba(204, 148, 35, 1)' },
          { offset: 1, color: 'rgba(94, 56, 0, 0.44)' }
        ],
        top: '#82FFC1',
        legend: '#F7D32F'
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
    const seriesDataCopy = selectedData.value.data.reduce((total, item, index, arr) => {
      const indexes = index + 1
      const objArr = [
        {
          type: 'bar',
          barWidth: 26,
          data: item.data,
          itemStyle: {
            color: {
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              type: 'linear',
              colorStops: colors[index].left
            }
          },
          stack: '1',
          name: item.name
        },
        {
          name: item.name,
          type: 'bar',
          barWidth: 10,
          data: item.data,
          itemStyle: {
            color: {
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              type: 'linear',
              colorStops: colors[index].right
            }
          },
          stack: '2',
          barGap: '0%',
          tooltip: {
            show: false
          }
        },
        {
          data:
            index == 0
              ? item.data.map((item) => item * 1)
              : item.data.map((itemCon, indexCon) => {
                  let number = 0
                  for (let i = 0; i < indexes; i++) {
                    number += arr[i].data[indexCon] * 1
                  }
                  return number
                }),
          type: 'pictorialBar',
          symbolPosition: 'end',
          symbol: 'diamond',
          symbolOffset: [0, '-50%'],
          symbolSize: [30, 10],
          color: '#82CDFF',
          itemStyle: {
            color: {
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              type: 'linear',
              colorStops: colors[index].right
            }
          },
          label: {
            show: index == arr.length - 1,
            position: 'top',
            color: '#ffffff',
            fontSize: 18,
            fontWeight: 'bold'
          },
          z: 10,
          stack: '3',
          name: item.name,
          tooltip: {
            show: false
          }
        }
      ]
      total = [...total, ...objArr]
      return total
    }, [])
    return {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        borderWidth: 0,
        padding: [10, 10],
        textStyle: {
          color: '#fff',
          fontSize: 28
        }
      },
      legend: {
        textStyle: { fontSize: 24, color: '#fff', borderRadius: 0 },
        itemWidth: 26,
        itemHeight: 26
      },
      grid: {
        // width: '10%'
      },
      xAxis: {
        data: selectedData.value.title,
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
          margin: 18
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
      series: seriesDataCopy
    }
  })
  const timeDistribution = () => {
    // const startDate = `${groupListSelect.value[2].valueSelect}-01-01 00:00:00`
    // const endDate = `${getYearEndDate(groupListSelect.value[2].valueSelect)} 23:59:59`
    const params = {
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : [],
      startDate: '2024-01-01 00:00',
      endDate: '2024-12-31 00:00',
      professionType: 'sz',
      dataTypeList: ['ywx', 'wwx'],
      assetTypeId: null,
      diseaseTypeId: null
      // assetTypeId: formData.assetTypeId,
      // diseaseTypeId: formData.diseaseTypeId
    }
    lib.api.bigScreenDiseaseApi.timeDistribution(params).then((res) => {
      if (res.success) {
        selectedData.value = res.result
      }
    })
  }
  onMounted(() => {
    const echValue = myChartRef.value.getInstance()
    echValue.on('legendselectchanged', function (event) {
      const selected = Object.values(event.selected)
      const indexArrFalse = [] // 为false 的 index索引
      // 2，5，8
      // index*3-1
      selected.map((item, index) => {
        if (!item) {
          indexArrFalse.push(index)
        }
      })
      // if (!selected[1]) {
      //   options.value.series[2].label.show = true
      // }
      // console.log(aa, event, '8888889', selected, options.value)
      echValue.setOption(options.value)
    })
  })
  watch(
    () => lib.store().screen.projectId,
    (value) => {
      timeDistribution()
    },
    {
      immediate: true
    }
  )
</script>

<style scoped lang="scss">
  .disease-repair-tail-right {
    position: relative;
    height: 648px;
    .chart {
    }
    .chart-bottom-img {
      position: absolute;
      bottom: 50px;
    }
  }
</style>
