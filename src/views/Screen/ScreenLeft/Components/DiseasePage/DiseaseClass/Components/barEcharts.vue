<template>
  <div class="bar-echarts-disease">
    <div class="back">
      <img @click="handleClick" src="@/assets/ScreenLeft/Components/DiseasePage/DiseaseClass/back.png" />
    </div>
    <!-- v-if="dataList.length && xAxis.length" -->
    <MyChart ref="myChartRef" class="chart" width="840px" height="300px" :option="options"></MyChart>
    <!-- <div v-else class="no-data">暂无数据</div> -->
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'
  import * as echarts from 'echarts'

  import MyChart from '@/components/MyChart/index.vue'
  const props = defineProps({
    // clickRowItem: {
    //   type: Object,
    //   default: () => {}
    // },
    dataList: {
      type: Array,
      default: () => []
    }
  })
  let MyCubeRect = echarts.graphic.extendShape({
    shape: {
      x: 0,
      y: 0,
      width: 48, // 柱宽
      zWidth: 8, // 阴影折角宽
      zHeight: 4 // 阴影折角高
    },
    buildPath: function (ctx, shape) {
      const api = shape.api
      const xAxisPoint = api.coord([shape.xValue, 0])
      const p0 = [shape.x, shape.y]
      const p1 = [shape.x - shape.width, shape.y]
      const p4 = [shape.x + shape.width, shape.y]
      const p2 = [xAxisPoint[0] - shape.width, xAxisPoint[1]]
      const p3 = [xAxisPoint[0] + shape.width, xAxisPoint[1]]

      ctx.moveTo(p0[0], p0[1]) // 0
      ctx.lineTo(p1[0], p1[1]) // 1
      ctx.lineTo(p2[0], p2[1]) // 2
      ctx.lineTo(p3[0], p3[1]) // 3
      ctx.lineTo(p4[0], p4[1]) // 4
      ctx.lineTo(p0[0], p0[1]) // 0

      ctx.closePath()
    }
  })
  let MyCubeShadow = echarts.graphic.extendShape({
    shape: {
      x: 0,
      y: 0,
      width: 48,
      zWidth: 8,
      zHeight: 4
    },
    buildPath: function (ctx, shape) {
      const api = shape.api
      const xAxisPoint = api.coord([shape.xValue, 0])
      const p0 = [shape.x, shape.y]
      const p1 = [shape.x - shape.width, shape.y]
      const p4 = [shape.x + shape.width, shape.y]
      const p6 = [shape.x + shape.width + 8, shape.y - 4]
      const p7 = [shape.x - shape.width + 8, shape.y - 4]
      const p3 = [xAxisPoint[0] + shape.width, xAxisPoint[1]]
      const p5 = [xAxisPoint[0] + shape.width + 8, xAxisPoint[1] - 4]

      ctx.moveTo(p4[0], p4[1]) // 4
      ctx.lineTo(p3[0], p3[1]) // 3
      ctx.lineTo(p5[0], p5[1]) // 5
      ctx.lineTo(p6[0], p6[1]) // 6
      ctx.lineTo(p4[0], p4[1]) // 4

      ctx.moveTo(p4[0], p4[1]) // 4
      ctx.lineTo(p6[0], p6[1]) // 6
      ctx.lineTo(p7[0], p7[1]) // 7
      ctx.lineTo(p1[0], p1[1]) // 1
      ctx.lineTo(p4[0], p4[1]) // 4
      ctx.closePath()
    }
  })
  echarts.graphic.registerShape('MyCubeRect', MyCubeRect)
  echarts.graphic.registerShape('MyCubeShadow', MyCubeShadow)
  const xAxis = ref([])
  const seriesData = ref([])
  // const dataList = ref([])
  const options = computed(() => {
    return {
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        textStyle: {
          color: '#fff',
          fontSize: 18
        },
        formatter: (params) => {
          return `${params.data}%`
        }
      },
      grid: {
        // height: 300
        top: '10%',
        bottom: '35%'
      },
      xAxis: {
        // data: ['纵向裂缝', '横向裂缝', '块裂', '龟裂'],
        data: xAxis.value,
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

        minInterval: 20,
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
      series: [
        {
          type: 'custom',
          renderItem: function (params, api) {
            const location = api.coord([api.value(0), api.value(1)])
            return {
              type: 'group',
              children: [
                {
                  type: 'MyCubeRect',
                  shape: {
                    api,
                    xValue: api.value(0),
                    yValue: api.value(1),
                    x: location[0],
                    y: location[1],
                    width: 10
                  },
                  style: {
                    fill: {
                      type: 'linear',
                      x: 0,
                      x2: 0,
                      y: 0,
                      y2: 1,
                      colorStops: [
                        { offset: 0, color: '#01A2FF' },
                        { offset: 1, color: '#01A2FF80' }
                      ]
                    }
                  }
                },
                {
                  type: 'MyCubeShadow',
                  shape: {
                    api,
                    xValue: api.value(0),
                    yValue: api.value(1),
                    x: location[0],
                    y: location[1],
                    width: 10
                  },
                  style: {
                    fill: {
                      type: 'linear',
                      x: 0,
                      x2: 0,
                      y: 0,
                      y2: 1,
                      colorStops: [
                        { offset: 0, color: '#01A2FF80' },
                        { offset: 1, color: '#01a2ff33' }
                      ]
                    }
                  }
                }
              ]
            }
          },
          // data: [59, 42, 22, 41]
          data: seriesData.value
        }
      ]
    }
  })

  const listValue = reactive({
    裂缝: {
      nameList: ['线裂', '网裂', '边角裂缝'],
      valueList: ['95.19', '4.65', '0.16']
    },
    松散: {
      nameList: ['坑槽'],
      valueList: [100]
    },
    其他: {
      nameList: ['损坏', '残缺', '剥落', '接缝料损坏'],
      valueList: [80.95, 9.52, 4.76, 4.76]
    },
    变形: {
      nameList: [],
      valueList: []
    }
  })
  const emits = defineEmits(['handleClick'])
  const handleClick = () => {
    emits('handleClick')
  }
  watch(
    () => props.dataList,
    (value) => {
      xAxis.value = props.dataList.map((item) => item.name)
      seriesData.value = props.dataList.map((item) => item.pro)
    },
    {
      immediate: true
    }
  )
</script>

<style scoped lang="scss">
  .bar-echarts-disease {
    .back {
      overflow: hidden;
      img {
        float: right;
        cursor: pointer;
      }
    }
    .no-data {
      width: 100%;
      height: 100%;
      font-size: 36px;
      line-height: 100px;
      color: #cccccc;
      text-align: center;
    }
  }
</style>
