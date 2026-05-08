<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-06-04 16:40:01
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-05-25 17:41:06
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\EvaluatePage\PavementBehavior\Components\PavementChart.vue
 * @Description: 图表
 *
-->
<template>
  <div class="pavement-chart-container">
    <MyChart ref="refChart" class="chart-box" width="100%" height="600px" :option="option"></MyChart>
    <img class="chart-bottom-img" src="@/assets/ChartImg/chart-bottom.png" />
  </div>
</template>
<script setup>
  import MyChart from '@/components/MyChart/index.vue'

  import lib from '@/utils/lib'
  // const props = defineProps({
  //   selectedData: {
  //     type: Array,
  //     default: () => []
  //   }
  // })
  const selectedData = defineModel('selectedData', { default: [] })

  const refChart = ref(null)
  const option = ref({})
  watch(
    selectedData,
    () => {
      const categoryData = selectedData.value.map((item) => {
        return {
          value: item.name,
          textStyle: {
            color: item.selected ? '#00f6ff' : '#ffffff'
          }
        }
      })
      const chartdata = selectedData.value.map((item) => {
        return {
          value: item.value,
          name: item.name,
          id: item.id
        }
      })
      const startValue = selectedData.value.length - 1
      option.value = {
        dataZoom: [
          {
            type: 'inside',
            startValue,
            minValueSpan: 6,
            maxValueSpan: 6,
            yAxisIndex: [0],
            zoomOnMouseWheel: false, // 关闭滚轮缩放
            moveOnMouseWheel: true, // 开启滚轮平移
            moveOnMouseMove: true // 鼠标移动能触发数据窗口平移
          },
          {
            type: 'slider',
            realtime: true,
            startValue,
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
            bottom: '20%',
            right: '0'
          }
        ],
        grid: {
          containLabel: true,
          left: 0,
          right: 110,
          bottom: 16,
          top: 20
        },
        xAxis: {
          axisLabel: {
            color: '#ffffff',
            fontSize: 30,
            margin: 34
          },
          axisTick: {
            show: false
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: '#ffffff',
              width: 1,
              type: 'dashed'
            }
          }
        },
        yAxis: {
          axisLabel: {
            color: '#ffffff',
            fontSize: 26,
            margin: 12,
            formatter: function(value) {
              // 如果文字长度超过15个字符，则截断并添加省略号
              if (value && value.length > 10) {
                return value.substring(0, 10) + '...'
              }
              return value
            }
          },
          axisTick: {
            show: false
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#ffffff'
            }
          },
          data: categoryData,
          type: 'category'
        },
        series: [
          {
            data: chartdata,
            type: 'bar',
            barWidth: 20,
            itemStyle: {
              color: {
                x: 1,
                y: 0,
                x2: 0,
                y2: 0,
                type: 'linear',
                colorStops: [
                  {
                    offset: 0,
                    color: '#21D1FF'
                  },
                  {
                    offset: 1,
                    color: 'rgba(6,38,165,0.17)'
                  }
                ]
              }
            }
          },
          {
            data: chartdata,
            type: 'bar',
            barWidth: 20,
            itemStyle: {
              color: {
                x: 1,
                y: 0,
                x2: 0,
                y2: 0,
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
            barGap: '0%'
          },
          {
            data: chartdata,
            type: 'pictorialBar',
            symbolPosition: 'end',
            symbol: 'diamond',
            symbolOffset: ['50%', 0],
            symbolSize: [26, 40],
            color: '#82CDFF',
            label: {
              show: true,
              position: 'right',
              color: '#ffffff',
              fontSize: 28,
              fontWeight: 'bold'
            },
            z: 10
          }
        ],
        tooltip: {
          show: true,
          textStyle: {
            fontSize: 28
          },
          formatter: function(params) {
            // 显示完整的名称和数值
            const name = params.name || params.data.name
            const value = params.value || params.data.value
            return `${name}: ${value}`
          }
        }
      }
      console.log(option.value, 'option')
    },
    { immediate: true, deep: true }
  )

  onMounted(() => {
    refChart.value.getInstance().on('click', (params) => {
      console.log(params)
      const name = params.name
      const id = params.data.id

      const layer = lib.bmap.getLayerByTag('EvaluateLine')
      const data = layer.getData()

      const selectedItem = selectedData.value.find((item) => item.id === id)
      if (selectedItem?.selected) {
        selectedItem.selected = false
        data.features.forEach((item) => {
          item.properties.picked = false
        })
        layer.setData(data)
        return
      }

      selectedData.value.forEach((item) => {
        item.selected = item.id === id
      })
      data.features.forEach((item) => {
        item.properties.picked = item.item.id === id
      })
      const feature = data.features.find((item) => item.item.id === id)
      if (feature?.item?.coordinateBaidu) {
        const bdCoordinate = JSON.parse(feature.item.coordinateBaidu)
        console.log(bdCoordinate, '百度坐标')
        const pt = new BMapGL.Point(bdCoordinate[0][0][0], bdCoordinate[0][0][1])
        console.log(pt, '百度坐标')
        lib.MyBMap.map.panTo(pt)
      }
      layer.setData(data)
    })
  })

  const handleClick = () => {
    const layer = lib.bmap.getLayerByTag('EvaluateLine')
    const data = layer.getData()
    data.features.forEach((item) => {
      // item.picked = true
      // item.properties.picked = true
      // item.state = { picked: true }
      item.properties.picked = true
    })
    layer.setData(data)
    layer.updateState()
    console.log(data)
  }
</script>
<style lang="scss" scoped>
  .pavement-chart-container {
    position: relative;
    .chart-bottom-img {
      position: absolute;
      bottom: 58px;
    }
  }
</style>
