<template>
  <div class="bar-echarts-disease-page" pos-relative>
    <MyChart ref="myChartRef" class="chart" width="840px" height="648px" :option="options"></MyChart>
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
  import { computed, onMounted, ref } from 'vue'

  import MyChart from '@/components/MyChart/index.vue'

  import lib from '@/utils/lib'
  const props = defineProps({
    selectedData: {
      type: Object,
      default: () => ({})
    }
  })
  const myChartRef = ref(null)

  const emits = defineEmits(['handleClick', 'handleStatus'])
  const selected = ref({
    已修复: true,
    未修复: true
  })
  onMounted(() => {
    const echValue = myChartRef.value.getInstance()
    echValue.on('click', (params) => {
      emits('handleClick', params)
    })
    echValue.on('legendselectchanged', function (event) {
      selected.value = event.selected
      emits('handleStatus', event.selected)
      let curData =
        selected.value['已修复'] && selected.value['未修复']
          ? diamondData[2]
          : selected.value['已修复'] && !selected.value['']
          ? diamondData[0]
          : !selected.value['已修复'] && selected.value['未修复']
          ? diamondData[1]
          : []
      options.value.series[1].data = curData
      options.value.series[3].data = curData
      // 修改顶部数字
      if (selected.value['已修复'] && selected.value['未修复']) {
        options.value.series[0].label.formatter = ({ value, dataIndex }) => {
          return ''
        }
        options.value.series[2].label.formatter = ({ value, dataIndex }) => {
          return diamondData[2][dataIndex]
        }
      } else if (selected.value['已修复']) {
        options.value.series[0].label.formatter = ({ value, dataIndex }) => {
          return value
        }
      } else if (selected.value['未修复']) {
        // options.value.series[0].label.formatter = ({ value, dataIndex }) => {
        //   return value
        // }
        options.value.series[2].label.formatter = ({ value, dataIndex }) => {
          return value
        }
      }
      myChartRef.value.getInstance().setOption(options.value)
    })
  })
  let diamondData = reactive({})
  watchEffect(() => {
    const dataArr = props.selectedData
    const arr = dataArr.data.reduce((pre, cur, index) => {
      pre[index] = cur.data.map((el, id) => el + (pre[index - 1] ? pre[index - 1][id] : 0))
      return pre
    }, [])
    diamondData = {
      0: dataArr.data[0]?.data.map((item) => item || 0), // 黄色
      1: dataArr.data[1]?.data.map((item) => item || 0), // 蓝色
      2: arr[1] // 总
    }
    console.log('diamondData', diamondData)
  })
  // 渲染
  const options = computed(() => {
    const dataArr = props.selectedData
    const color = [
      [
        { offset: 0, color: '#efff37' },
        { offset: 0.5, color: '#efff37' },
        { offset: 0.5, color: '#d5e700' },
        { offset: 1, color: '#d5e700' }
      ],
      [
        { offset: 0, color: '#32ffee' },
        { offset: 0.5, color: '#32ffee' },
        { offset: 0.5, color: '#00e8d5' },
        { offset: 1, color: '#00e8d5' }
      ]
      // [
      //   { offset: 0, color: '#54a0ff' },
      //   { offset: 0.5, color: '#54a0ff' },
      //   { offset: 0.5, color: '#1f83ff' },
      //   { offset: 1, color: '#1f83ff' }
      // ]
    ]

    const series = dataArr.data.reduce((p, c, i, array) => {
      console.log(c, i, 'qqqqqqqq')
      p.push(
        {
          z: i + 1,
          stack: '总量',
          type: 'bar',
          name: c.name,
          barWidth: 35,
          data: c.data,
          itemStyle: { color: { type: 'linear', x: 0, x2: 1, y: 0, y2: 0, colorStops: color[i] } },
          label: {
            show: true,
            position: 'top',
            color: '#ffffff',
            fontSize: 24,
            fontStyle: 'bold',
            align: 'center',
            formatter: function ({ value, dataIndex }) {
              const num1 = array[0].data[dataIndex]
              const num2 = array[1].data[dataIndex]
              // 查找是否为当前系列的最大值
              const maxValue = Math.max(num1, num2)
              if (i == 1) {
                return num1 + num2
              } else {
                return ''
              }
            }
          }
        },
        {
          z: i + 10,
          name: c.name,
          type: 'pictorialBar',
          symbolPosition: 'end',
          symbol: 'diamond',
          symbolOffset: [0, '-50%'],
          symbolSize: [35, 10],
          data: diamondData[2],
          itemStyle: { color: { type: 'linear', x: 0, x2: 1, y: 0, y2: 0, colorStops: color[i] } },
          tooltip: { show: false }
        }
      )

      // 是否最后一个了？
      // if (p.length === array.length * 2) {
      //   p.push({
      //     z: array.length * 2,
      //     type: 'pictorialBar',
      //     symbolPosition: 'start',
      //     data: dataArr.data[0].data,
      //     symbol: 'diamond',
      //     symbolOffset: ['0%', '50%'],
      //     symbolSize: [30, 10],
      //     itemStyle: { color: { type: 'linear', x: 0, x2: 1, y: 0, y2: 0, colorStops: color[0] } },
      //     tooltip: { show: false }
      //   })
      //   return p
      // }
      return p
    }, [])
    // tooltip
    const tooltip = {
      trigger: 'axis',
      textStyle: {
        fontSize: 28
      },
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
      }
    }

    // legend
    const legend = {
      data: dataArr.data.map((item) => item.name),

      itemGap: 15,
      // bottom: '3%',
      top: '5%',
      selectedMode: true,
      textStyle: { fontSize: 24, color: '#fff' },
      itemWidth: 25,
      itemHeight: 15
    }
    // grid
    const grid = {
      left: '3%',
      right: '1%',
      bottom: '3%',
      top: '18%',
      containLabel: true
    }
    // xAxis
    const xAxis = {
      axisTick: { show: true },
      axisLine: { lineStyle: { color: 'rgba(255,255,255, .2)' } },
      axisLabel: {
        color: '#FFFFFF', // X轴标签颜色
        textStyle: {
          fontSize: 28
        },
        margin: 36
      },
      data: dataArr.title
    }

    // yAxis
    const yAxis = [
      {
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
      }
    ]
    return { tooltip, xAxis, yAxis, series, grid, legend }
  })
</script>

<style scoped lang="scss">
  .bar-echarts-disease-page {
  }
</style>
