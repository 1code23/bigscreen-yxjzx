<template>
  <div class="pie-echarts-disease">
    <MyChart ref="myChartRef" class="chart" width="840px" height="300px" :option="options"></MyChart>
  </div>
</template>

<script setup>
  import { onMounted, reactive, ref } from 'vue'

  import MyChart from '@/components/MyChart/index.vue'

  import PieEchartsBg from '@/assets/ScreenLeft/Components/DiseasePage/DiseaseClass/pieEchartsBg.png'

  import 'echarts-gl'
  const colorArr = ['#078BFD', '#41F8EE', '#0B5FA9', '#07C2FD']
  const color = ['#00FAFF', '#009DFF', '#4D5EFB', '#FFD240', '#56c0f4']
  // let data = [
  //   // { name: '裂缝', value: 76.47, itemStyle: { color: '#078BFD' }, startRatio: 0, endRatio: 0.7 },
  //   // { name: '变形', value: 0, itemStyle: { color: '#07C2FD' }, startRatio: 0.7, endRatio: 1 },
  //   // { name: '松散', value: 20.96, itemStyle: { color: '#41F8EE' }, startRatio: 0.7, endRatio: 1 },
  //   // { name: '其他', value: 2.57, itemStyle: { color: '#0B5FA9' }, startRatio: 0.7, endRatio: 1 }
  //   { name: '裂缝', value: 76.47, itemStyle: { color: '#078BFD' } },
  //   { name: '变形', value: 0, itemStyle: { color: '#07C2FD' } },
  //   { name: '松散', value: 20.96, itemStyle: { color: '#41F8EE' }},
  //   { name: '其他', value: 2.57, itemStyle: { color: '#0B5FA9' } }
  // ]
  const props = defineProps({
    data: {
      type: Array,
      default: () => []
    }
  })
  let dataPie = []
  const getPie3D = (pieData, internalDiameterRatio) => {
    const series = []
    let sumValue = 0
    let startValue = 0
    let endValue = 0
    const legendData = []
    const k = typeof internalDiameterRatio !== 'undefined' ? (1 - internalDiameterRatio) / (1 + internalDiameterRatio) : 1 / 3

    pieData.sort((a, b) => {
      return b.value - a.value
    })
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
        },
        radius: '50%',
        center: ['10%', '10%']
        // 添加点击事件监听
        // onEvents: {
        //   click: (params) => {
        //     console.log('Surface clicked at position:', params.data)
        //     // 在这里处理点击事件逻辑
        //   }
        // }
      }

      if (typeof pieData[i].itemStyle != 'undefined') {
        const itemStyle = {}
        typeof pieData[i].itemStyle.color != 'undefined' ? (itemStyle.color = pieData[i].itemStyle.color) : null
        typeof pieData[i].itemStyle.opacity != 'undefined' ? (itemStyle.opacity = pieData[i].itemStyle.opacity) : null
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
      series[i].parametricEquation = getParametricEquation(series[i].pieData.startRatio, series[i].pieData.endRatio, false, false, k, series[i].pieData.value)
      startValue = endValue
      legendData.push(series[i].name)
    }
    // const boxHeight = getHeight3D(series, 25) // 通过传参设定3d饼/环的高度，26代表26px
    // 准备待返回的配置项，把准备好的 legendData、series 传入。
    const option = {
      legend: {
        orient: 'vertical',
        data: legendData,
        textStyle: {
          color: '#FFFFFF',
          fontSize: 26
        },
        itemGap: 30,
        itemWidth: 26,
        itemHeight: 26,
        icon: 'roundRect',
        formatter: function (name) {
          const item = dataPie.filter((item) => item.name == name)[0]
          return ` ${item.name}     ${item.value}%`
        },
        right: 40,
        top: '15%' // 居右显示
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.5)',
        textStyle: {
          color: '#fff'
        },
        formatter: (params) => {
          if (params.seriesName !== 'mouseoutSeries' && params.seriesName !== 'pie2d') {
            const bfb = ((option.series[params.seriesIndex].pieData.endRatio - option.series[params.seriesIndex].pieData.startRatio) * 100).toFixed(2)
            return (
              `${params.seriesName}<br/>` +
              `<span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:${params.color};"></span>` +
              `${bfb}%`
            )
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
      // backgroundColor: PieEchartsBg,
      grid3D: {
        show: false,
        boxHeight: 4, // 圆环的高度
        left: '-19%',
        top: '-35px', // 3d饼图的位置
        viewControl: {
          alpha: 20, // 角度
          distance: 200, // 调整视角到主体的距离，类似调整zoom
          rotateSensitivity: 0, // 设置为0无法旋转
          zoomSensitivity: 0, // 设置为0无法缩放
          panSensitivity: 0, // 设置为0无法平移
          autoRotate: false // 自动旋转
        }
      },
      series: series
    }
    return option
  }
  // 获取3d丙图的最高扇区的高度
  const getHeight3D = (series, height) => {
    series.sort((a, b) => {
      return b.pieData.value - a.pieData.value
    })
    return (height * 25) / series[0].pieData.value || 1
  }

  // 生成扇形的曲面参数方程，用于 series-surface.parametricEquation
  const getParametricEquation = (startRatio, endRatio, isSelected, isHovered, k, h) => {
    // 计算
    const midRatio = (startRatio + endRatio) / 2
    const startRadian = startRatio * Math.PI * 2
    const endRadian = endRatio * Math.PI * 2
    const midRadian = midRatio * Math.PI * 2
    // 如果只有一个扇形，则不实现选中效果。
    if (startRatio === 0 && endRatio === 1) {
      isSelected = true
    }
    // 通过扇形内径/外径的值，换算出辅助参数 k（默认值 1/3）
    k = typeof k !== 'undefined' ? k : 1 / 3
    // 计算选中效果分别在 x 轴、y 轴方向上的位移（未选中，则位移均为 0）
    const offsetX = isSelected ? Math.cos(midRadian) * 0.1 : 0
    const offsetY = isSelected ? Math.sin(midRadian) * 0.1 : 0
    // 计算高亮效果的放大比例（未高亮，则比例为 1）
    const hoverRate = isHovered ? 1.05 : 1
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
        return Math.sin(v) > 0 ? 1 * h * 0.1 : -1
      }
    }
  }
  const options = ref(null)
  watch(
    () => props.data,
    (value) => {
      dataPie = props.data.map((item, index) => {
        return {
          name: item.name,
          value: item.pro,
          itemStyle: {
            color: color[index]
          }
        }
      })
      options.value = getPie3D(dataPie, 0)
    },
    {
      immediate: true
    }
  )

  // 是否需要label指引线，如果要就添加一个透明的2d饼状图并调整角度使得labelLine和3d的饼状图对齐，并再次setOption
  // options.series.push({
  //     name: 'pie2d',
  //     type: 'pie',
  //     labelLine: {
  //         length: 10,
  //         length2: 10
  //     },
  //     startAngle: -25, // 起始角度，支持范围[0, 360]。
  //     clockwise: false, // 饼图的扇区是否是顺时针排布。上述这两项配置主要是为了对齐3d的样式
  //     radius: ['65%', '65%'],
  //     center: ['55%', '48%'], // 指示线的位置
  //     data: data,
  //     itemStyle: {
  //         opacity: 0
  //     }
  // })

  const emits = defineEmits(['handleClick'])
  const myChartRef = ref(null)
  onMounted(() => {
    const echValue = myChartRef.value.getInstance()
    echValue.on('click', (params) => {
      emits('handleClick', params)
    })
  })
</script>

<style scoped lang="scss">
  .pie-echarts-disease {
    .chart {
      background: url('@/assets/ScreenLeft/Components/DiseasePage/DiseaseClass/pieEchartsBg.png') no-repeat left;
    }
  }
</style>
