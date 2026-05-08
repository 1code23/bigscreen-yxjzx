<!-- 病害发展趋势 -->
<template>
  <div class="disease-development-trend" pos-relative>
    <XJHeaderCard title="病害发展趋势"></XJHeaderCard>
    <MyChart ref="myChartRef" width="840px" height="840px" z-1 :option="options"></MyChart>
    <img
      pos-absolute
      bottom-65
      z-0
      left-20
      w830
      style="z-index: -1"
      :src="lib.utils.getAssetsFile(`ScreenLeft/Components/DiseasePage/DiseasePreview/chartBg.png`)" />
  </div>
</template>

<script setup>
  import moment from 'moment'

  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  import MyChart from '@/components/MyChart/index.vue'

  import lib from '@/utils/lib'
  const myChartRef = ref()

  const resultData = ref([
    // { name: '2月', num1: 0, num2: 0, num3: 0 },
    // { name: '3月', num1: 0, num2: 0, num3: 0 },
    // { name: '4月', num1: 0, num2: 0, num3: 0 },
    // { name: '5月', num1: 0, num2: 0, num3: 0 },
    // { name: '6月', num1: 522, num2: 4, num3: 526 },
    // { name: '7月', num1: 289, num2: 1, num3: 290 }
  ])
  let barWidth = 35 / resultData.value.length < 22 ? 22 : 35 / resultData.value.length

  let colors = []
  let colors1 = []
  for (let i = 0; i < resultData.value.length; i += 1) {
    colors.push({
      type: 'linear',
      x: 0,
      x2: 1,
      y: 0,
      y2: 0,
      colorStops: [
        {
          offset: 0,
          color: '#1cb4f2' // 最左边
        },
        {
          offset: 0.5,
          color: '#0071b5' // 左边的右边 颜色
        },
        {
          offset: 0.5,
          color: '#0089d0' // 右边的左边 颜色
        },
        {
          offset: 1,
          color: '#00497c'
        }
      ]
    })
    colors1.push({
      type: 'linear',
      x: 0,
      x2: 1,
      y: 0,
      y2: 0,
      colorStops: [
        {
          offset: 0,
          color: '#08e1c4' // 最左边
        },
        {
          offset: 0.5,
          color: '#08d9bd' // 左边的右边 颜色
        },
        {
          offset: 0.5,
          color: '#009c83' // 右边的左边 颜色
        },
        {
          offset: 1,
          color: '#08d9bd'
        }
      ]
    })
  }
  watch(
    () => resultData.value,
    (value) => {
      barWidth = 35 / resultData.value.length < 22 ? 22 : 35 / resultData.value.length
      colors = []
      colors1 = []
      for (let i = 0; i < resultData.value.length; i += 1) {
        colors.push({
          type: 'linear',
          x: 0,
          x2: 1,
          y: 0,
          y2: 0,
          colorStops: [
            {
              offset: 0,
              color: '#1cb4f2' // 最左边
            },
            {
              offset: 0.5,
              color: '#0071b5' // 左边的右边 颜色
            },
            {
              offset: 0.5,
              color: '#0089d0' // 右边的左边 颜色
            },
            {
              offset: 1,
              color: '#00497c'
            }
          ]
        })
        colors1.push({
          type: 'linear',
          x: 0,
          x2: 1,
          y: 0,
          y2: 0,
          colorStops: [
            {
              offset: 0,
              color: '#08e1c4' // 最左边
            },
            {
              offset: 0.5,
              color: '#08d9bd' // 左边的右边 颜色
            },
            {
              offset: 0.5,
              color: '#009c83' // 右边的左边 颜色
            },
            {
              offset: 1,
              color: '#08d9bd'
            }
          ]
        })
      }
    },
    {
      deep: true
    }
  )
  const options = computed(() => {
    return {
      // dataZoom: [
      //   {
      //     type: 'inside',
      //     startValue: resultData.value.length,
      //     minValueSpan: 4,
      //     maxValueSpan: 4,
      //     moveOnMouseMove: true // 鼠标移动能触发数据窗口平移
      //   },
      //   {
      //     type: 'slider',
      //     realtime: true,
      //     startValue: resultData.value.length
      //   }
      // ],
      // backgroundColor: '#001829',
      color: ['#1cb4f2', '', '', '#08e1c4', '', '#5cfe00'],
      dataset: [
        {
          source: resultData.value,
          dimensions: ['name', 'num1', 'num2', 'num3']
        }
      ],
      legend: {
        //   left: '25%',
        selectedMode: false,
        textStyle: { fontSize: 24, color: '#fff' },
        itemWidth: 25,
        itemHeight: 15,
        itemGap: 15,
        top: '5%'
      },
      // 提示框
      tooltip: {
        trigger: 'axis',
        textStyle: {
          fontSize: 28
        },
        formatter(params) {
          let result = ''
          const markerList = []
          for (let i = 0; i < params.length; i += 1) {
            const { marker, seriesType } = params[i]
            if (seriesType === 'bar' || seriesType === 'line') {
              markerList.push(marker)
            }
          }
          if (params.length > 0 && markerList.length > 1) {
            const { data } = params[0]
            result += `${data.name}<br/>${markerList[0]}其他：${data.num1}<br/>${markerList[1]}严重：${data.num2}<br/>${markerList[2]}总量：${data.num3}`
          }
          return result
        },
        axisPointer: {
          // 坐标轴指示器，坐标轴触发有效
          type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
        }
      },
      // 区域位置
      grid: {
        left: '3%',
        right: '1%',
        bottom: '3%',
        top: '18%',
        containLabel: true
      },
      // X轴
      xAxis: {
        type: 'category',
        axisLabel: {
          color: '#FFFFFF', // X轴标签颜色
          textStyle: {
            fontSize: 28
          },
          margin: 36
        },
        axisLine: {
          show: true,
          lineStyle: {
            color: '#004B97'
          }
        },
        splitLine: {
          show: false
        },
        axisTick: {
          show: false
        }
      },
      yAxis: {
        show: true,
        splitNumber: 4,
        //   name: '(%)',
        nameTextStyle: {
          color: '#fff',
          padding: [0, 0, -8, -42]
        },
        axisLine: { show: false },
        axisLabel: { textStyle: { fontSize: 28, color: '#fff' } },
        splitLine: {
          show: true,
          lineStyle: {
            color: '#fff',
            width: 1, // 分割线的宽度
            type: 'dashed' // 分割线的类型，默认为实线
          }
        }
      },
      series: [
        {
          type: 'bar',
          name: '其他',
          barWidth,
          itemStyle: {
            normal: {
              color(params) {
                return colors[params.dataIndex % 7]
              }
            }
          },
          label: {
            show: true,
            position: [barWidth / 2, -(barWidth + 5)],
            color: '#ffffff',
            fontSize: 22,
            fontStyle: 'bold',
            align: 'center'
          },
          encode: {
            x: 'name',
            y: 'num1'
          }
        },
        {
          z: 2,
          type: 'pictorialBar',
          encode: {
            x: 'name',
            y: 'num1'
          },
          symbol: 'diamond',
          symbolOffset: ['-63%', '50%'],
          symbolSize: [barWidth, barWidth * 0.5],
          itemStyle: {
            normal: {
              color(params) {
                return colors[params.dataIndex % 7]
              }
            }
          }
        },
        {
          z: 3,
          type: 'pictorialBar',
          symbolPosition: 'end',
          encode: {
            x: 'name',
            y: 'num1'
          },
          symbol: 'diamond',
          symbolOffset: ['-63%', '-50%'],
          symbolSize: [barWidth, barWidth * 0.5],
          itemStyle: {
            normal: {
              borderWidth: 0,
              color(params) {
                return colors[params.dataIndex % 7].colorStops[0].color
              }
            }
          }
        },
        {
          type: 'bar',
          name: '严重',
          barWidth,
          itemStyle: {
            normal: {
              color(params) {
                return colors1[params.dataIndex % 7]
              }
            }
          },
          label: {
            show: true,
            position: [barWidth / 2, -(barWidth + 5)],
            color: '#ffffff',
            fontSize: 22,
            fontStyle: 'bold',
            align: 'center'
          },
          encode: {
            x: 'name',
            y: 'num2'
          }
        },
        {
          z: 2,
          type: 'pictorialBar',
          encode: {
            x: 'name',
            y: 'num2'
          },
          symbol: 'diamond',
          symbolOffset: ['63%', '50%'],
          symbolSize: [barWidth, barWidth * 0.5],
          itemStyle: {
            normal: {
              color(params) {
                return colors1[params.dataIndex % 7]
              }
            }
          }
        },
        {
          z: 3,
          type: 'pictorialBar',
          symbolPosition: 'end',
          encode: {
            x: 'name',
            y: 'num2'
          },
          symbol: 'diamond',
          symbolOffset: ['62%', '-50%'],
          symbolSize: [barWidth, barWidth * 0.5],
          itemStyle: {
            normal: {
              borderWidth: 0,
              color(params) {
                return colors1[params.dataIndex % 7].colorStops[0].color
              }
            }
          }
        },
        {
          type: 'line',
          name: '总量',
          smooth: true,
          symbolSize: 10,
          itemStyle: {
            normal: {
              color: '#5cfe00' // 折线的颜色
            }
          },
          encode: {
            x: 'name',
            y: 'num3'
          }
        }
      ]
    }
  })

  const levelDistribution = () => {
    lib.api.bigScreenDiseaseApi
      .levelDistribution({
        // startDate: moment().format('YYYY-MM-DD 00:00:00'),
        // endDate: moment().format('YYYY-MM-DD 23:59:59')
      })
      .then((res) => {
        if (res.success) {
          const objAll = {}
          res.result.data.forEach((item) => {
            objAll[item.name] = item.data
          })
          const arr = []
          res.result.title.forEach((item, index) => {
            let obj = {
              name: item.split('-')[1],
              num1: objAll['其他'][index] || 0, // 其他
              num2: objAll['严重'][index] || 0, // 严重
              num3: objAll['总量'][index] || 0 // 总量
            }
            arr.push(obj)
          })
          resultData.value = arr
        }
      })
  }
  watch(
    () => lib.store().screen.projectId,
    (value) => {
      levelDistribution()
    },
    {
      immediate: true
    }
  )
</script>
<style lang="scss" scoped></style>
