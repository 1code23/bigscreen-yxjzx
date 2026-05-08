<template>
  <div class="one-chart-disease-distribution">
    <MyChart ref="myChartRef" width="805px" height="600px" :option="options"></MyChart>
  </div>
</template>

<script setup>
  import { computed, reactive, ref } from 'vue'

  import MyChart from '@/components/MyChart/index.vue'
  const props = defineProps({
    nextParamsRow: {
      type: Object,
      default: () => {}
    },
    dataList: {
      type: Array,
      default: () => []
    }
  })

  const yAxisList = ref([])
  const seriesData = ref([])

  const options = computed(() => {
    return {
      dataZoom: [
        {
          type: 'inside',
          startValue: props.dataList.length - 1,
          endValue: props.dataList.length - 3,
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
          // // startValue,
          // // endValue,
          startValue: props.dataList.length - 1,
          endValue: props.dataList.length - 3,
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
      grid: {
        width: '55%',
        right: 60
        // left: '14%'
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
        data: props.dataList
          .map((item) => {
            return item.name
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
          // rotate: 30,
          // 设置最大宽度
          // 或者使用 formatter 函数手动处理
          formatter: function (value) {
            if (value.length > 10) {
              return value.substring(0, 10) + '...'
            }
            return value
          }
        }
      },
      series: [
        {
          data: props.dataList
            .map((item) => {
              return item.count
            })
            .reverse(),
          label: {
            show: true,
            position: 'right',
            color: '#FFFFFF', // 柱状图标签颜色
            fontSize: 22,
            fontStyle: 'bold',
            align: 'center',
            offset: [10, 0]
          },
          barWidth: '24px',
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
          name: '病害总数'
        }
      ]
    }
  })
  const emits = defineEmits(['handleClick'])
  const myChartRef = ref(null)
  onMounted(() => {
    const echValue = myChartRef.value.getInstance()
    echValue.on('click', (params) => {
      emits('handleClick', 2, params)
    })
  })
</script>

<style scoped lang="scss"></style>
