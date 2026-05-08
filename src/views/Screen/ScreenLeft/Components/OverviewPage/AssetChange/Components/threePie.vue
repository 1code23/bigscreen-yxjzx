<template>
  <div class="three-pie-container">
    <!-- @click="handleClick" -->
    <MyChart ref="myChartRef" class="chart" width="840px" height="300px" :option="options"></MyChart>
  </div>
</template>

<script setup>
  import { onMounted, reactive, ref, watchEffect } from 'vue'

  // import MyChart from '@/components/MyChart/index.vue'
  import MyChart from '@/components/MyChart/index.vue'

  import 'echarts-gl'
  const props = defineProps({
    data: {
      type: Array,
      default: () => []
    }
  })
  const options = ref(null)
  // 根据 focusItem 名称映射颜色，确保颜色固定
  const colorMap = {
    '已完成': '#00FAFF',
    '未完成': 'yellow'
  }
  const color = ['#00FAFF', 'yellow'] // 保留作为默认值
  // '#4D5EFB', '#FFD240', '#56c0f4'

  // * 生成扇形的曲面参数方程，用于 series-surface.parametricEquation
  const getParametricEquation = (startRatio, endRatio, isSelected, isHovered, k, h) => {
    // 计算
    const midRatio = (startRatio + endRatio) / 2

    const startRadian = startRatio * Math.PI * 2
    const endRadian = endRatio * Math.PI * 2
    const midRadian = midRatio * Math.PI * 2

    // 如果只有一个扇形，则不实现选中效果。
    if (startRatio === 0 && endRatio === 1) {
      isSelected = false
    }

    // 通过扇形内径/外径的值，换算出辅助参数 k（默认值 2/3）
    k = typeof k !== 'undefined' ? k : 2 / 3

    // 计算选中效果分别在 x 轴、y 轴方向上的位移（未选中，则位移均为 0）
    const offsetX = isSelected ? Math.cos(midRadian) * 0.1 : -0.1
    const offsetY = isSelected ? Math.sin(midRadian) * 0.1 : 0.5

    // 计算高亮效果的放大比例（未高亮，则比例为 1）
    const hoverRate = isHovered ? 1.05 : 1.25

    // 返回曲面参数方程
    return {
      u: {
        min: -Math.PI,
        max: Math.PI * 3,
        step: Math.PI / 32
      },

      v: {
        min: 0,
        max: Math.PI * 2,
        step: Math.PI / 20
      },

      x: function (u, v) {
        if (u < startRadian) {
          return offsetX + Math.cos(startRadian) * (1 + Math.cos(v) * k) * hoverRate
        }
        if (u > endRadian) {
          return offsetX + Math.cos(endRadian) * (1 + Math.cos(v) * k) * hoverRate
        }
        return offsetX + Math.cos(u) * (1 + Math.cos(v) * k) * hoverRate
      },

      y: function (u, v) {
        if (u < startRadian) {
          return offsetY + Math.sin(startRadian) * (1 + Math.cos(v) * k) * hoverRate
        }
        if (u > endRadian) {
          return offsetY + Math.sin(endRadian) * (1 + Math.cos(v) * k) * hoverRate
        }
        return offsetY + Math.sin(u) * (1 + Math.cos(v) * k) * hoverRate
      },

      z: function (u, v) {
        if (u < -Math.PI * 0.5) {
          return Math.sin(u)
        }
        if (u > Math.PI * 2.5) {
          return Math.sin(u) * h * 0.1
        }
        return Math.sin(v) > 0 ? 1 * h * 0.2 : 1
      }
    }
  }
  // * 生成模拟 3D 饼图的配置项
  const getPie3D = (pieData, internalDiameterRatio) => {
    const series = []
    let sumValue = 0
    let startValue = 0
    let endValue = 0
    const legendData = []
    const k = typeof internalDiameterRatio !== 'undefined' ? (1 - internalDiameterRatio) / (1 + internalDiameterRatio) : 1 / 3

    // 为每一个饼图数据，生成一个 series-surface 配置
    for (let i = 0; i < pieData.length; i++) {
      sumValue += pieData[i].value

      const seriesItem = {
        name: typeof pieData[i].name === 'undefined' ? `series${i}` : pieData[i].name,
        type: 'surface',
        parametric: true,
        wireframe: {
          show: false
        },
        pieData: pieData[i],
        pieStatus: {
          selected: false,
          hovered: false,
          k: k
        }
      }

      if (typeof pieData[i].itemStyle !== 'undefined') {
        const itemStyle = {}

        typeof pieData[i].itemStyle.color !== 'undefined' ? (itemStyle.color = pieData[i].itemStyle.color) : (itemStyle.color = null)
        typeof pieData[i].itemStyle.opacity !== 'undefined' ? (itemStyle.opacity = pieData[i].itemStyle.opacity) : (itemStyle.opacity = null)

        seriesItem.itemStyle = itemStyle
      }
      series.push(seriesItem)
    }

    // 使用上一次遍历时，计算出的数据和 sumValue，调用 getParametricEquation 函数，
    // 向每个 series-surface 传入不同的参数方程 series-surface.parametricEquation，也就是实现每一个扇形。
    for (let i = 0; i < series.length; i++) {
      endValue = startValue + series[i].pieData.value

      series[i].pieData.startRatio = startValue / sumValue
      series[i].pieData.endRatio = endValue / sumValue
      series[i].parametricEquation = getParametricEquation(series[i].pieData.startRatio, series[i].pieData.endRatio, false, false, k, 40)
      // series[i].pieData.value

      startValue = endValue

      legendData.push(series[i].name)
    }

    // 补充一个透明的圆环，用于支撑高亮功能的近似实现。
    // series.push({
    //   name: 'mouseoutSeries',
    //   type: 'surface',
    //   parametric: true,
    //   wireframe: {
    //     show: false
    //   },
    //   itemStyle: {
    //     opacity: 0
    //   },
    //   parametricEquation: {
    //     u: {
    //       min: 0,
    //       max: Math.PI * 2,
    //       step: Math.PI / 20
    //     },
    //     v: {
    //       min: 0,
    //       max: Math.PI,
    //       step: Math.PI / 20
    //     },
    //     x: function (u, v) {
    //       return Math.sin(v) * Math.sin(u) + Math.sin(u)
    //     },
    //     y: function (u, v) {
    //       return Math.sin(v) * Math.cos(u) + Math.cos(u)
    //     },
    //     z: function (u, v) {
    //       return Math.cos(v) > 0 ? 0.1 : -0.1
    //     }
    //   }
    // })
    // 准备待返回的配置项，把准备好的 legendData、series 传入。
    const option = {
      legend: {
        show: true,
        // orient: 'vertical',
        textStyle: {
          color: '#ffffff',
          fontSize: 26
        },
        itemWidth: 43,
        itemHeight: 26,
        itemGap: 20,
        // top: 20,
        // right: 200,
        bottom: 30,
        left: 0,
        data: legendData
      },
      tooltip: {
        show: true,
        backgroundColor: 'none',
        padding: 0,
        borderWidth: 0,
        // borderColor: 'none',
        formatter: function (params) {
          if (params.seriesName !== 'mouseoutSeries') {
            return `<div style="width:269px;
                  height: 39px;
                  opacity: 0.9;
                  background: #0d284d;
                  border: 1px solid #6ba1d0;
                  border-radius: 4px;">
                  <div style="height:7px"></div>
                  <span style="position:absolute;top:10px;left:20px;">${params.marker.replace('width:10px;height:10px', 'width:6px;height:6px')}</span>
                  <span style='color:#5BC8FF;margin-left:40px;margin-right:16px;font-weight: 400;font-size:22px'>${params.seriesName}</span>
                  <span style="width: 51px;text-align:center;color:#ffffff;font-size:25px;">${option.series[params.seriesIndex].pieData.value}%</span>
                  </div>`
          }
        }
      },
      xAxis3D: {
        min: -1,
        max: 1
      },
      yAxis3D: {
        min: -1,
        max: 1
      },
      zAxis3D: {
        min: -1,
        max: 1
      },
      grid3D: {
        show: false,
        boxHeight: 4,
        boxWidth: 115,
        left: -250,
        top: -30,
        viewControl: {
          // 3d效果可以放大、旋转等，请自己去查看官方配置
          alpha: 35,
          beta: 0,
          rotateSensitivity: 0,
          zoomSensitivity: 0,
          panSensitivity: 0,
          autoRotate: false
        },
        // 后处理特效可以为画面添加高光、景深、环境光遮蔽（SSAO）、调色等效果。可以让整个画面更富有质感。
        postEffect: {
          // 配置这项会出现锯齿，请自己去查看官方配置有办法解决
          enable: true,
          bloom: {
            enable: true,
            bloomIntensity: 0.1
          },
          SSAO: {
            enable: true,
            quality: 'medium',
            radius: 2
          }
        }
      },
      series: series
    }
    return option
  }

  const emits = defineEmits(['handleClick'])
  const myChartRef = ref(null)
  let isSelected = false
  onMounted(() => {
    const echValue = myChartRef.value.getInstance()
    echValue.on('click', (params) => {
      if (params.seriesName == 'mouseoutSeries') return
      isSelected = !isSelected // 切换选中状态
      params.selected = isSelected
      emits('handleClick', params)
    })
  })
  watchEffect(() => {
    // if (props.data.length === 0) return
    let totalCount = 0
    props.data.forEach((item) => {
      totalCount += item.count // 计算总数
    })
    if (totalCount === 0) {
      options.value = null
      return
    }
    const data = props.data.map((item, index) => {
      // 根据 focusItem 名称获取颜色，如果没有则使用索引对应的颜色作为兜底
      const itemColor = colorMap[item.focusItem] || color[index] || color[0]
      // 使用 Math.round 四舍五入，而不是 parseInt 截断
      const percentage = Math.round((item.count / totalCount) * 100)
      return {
        name: item.focusItem,
        value: percentage,
        itemStyle: {
          color: itemColor
        }
      }
    })
    // 确保百分比总和为100%，将差值加到最后一个元素
    const sumPercentage = data.reduce((sum, item) => sum + item.value, 0)
    if (sumPercentage !== 100 && data.length > 0) {
      data[data.length - 1].value += (100 - sumPercentage)
    }
    options.value = getPie3D(data, 0.8)
  })
</script>

<style scoped lang="scss">
  .three-pie-container {
    display: inline-block;
    width: 318px;

    // height: 285px;
    height: 300px;
    margin-top: 60px;

    // overflow: hidden;

    // width: 804px;
    // height: 218px;
    // padding: 4px 0 12px 71px;
    // margin-top: 14px;
    // background: url('@/assets/ScreenLeft/Components/OverviewPage/bg.png') no-repeat;
    .chart {
      background: url('@/assets/ScreenLeft/Components/OverviewPage/pieBg.png') no-repeat;
      background-position: 0 33px;
      background-size: 318px 163px;
    }
  }
</style>
