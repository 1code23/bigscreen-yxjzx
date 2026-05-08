<template>
  <div class="top-chart-disease-page">
    <MyChart pos-absolute mt-35 z-1 ref="myChartRef" class="chart" width="520px" height="300px" :option="options"></MyChart>
    <img pos-absolute bottom-40 z-0 left-20 :src="lib.utils.getAssetsFile(`ScreenLeft/Components/DiseasePage/DiseasePreview/chartBg.png`)" />
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  import MyChart from '@/components/MyChart/index.vue'

  import lib from '@/utils/lib'
  const props = defineProps({
    resultValue: {
      type: Object,
      default: () => {}
    }
  })
  const options = computed(() => {
    return {
      // dataZoom: [
      //   {
      //     type: 'inside',
      //     minValueSpan: 5,
      //     maxValueSpan: 5
      //   },
      //   {
      //     type: 'slider'
      //   }
      // ],
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        textStyle: {
          color: '#fff',
          fontSize: 20
        }
      },
      grid: {
        top: 0,
        height: '200px',
        left: '100px',
        width: '75%'
      },
      yAxis: {
        type: 'category',
        data: ['已修复', '跟踪中'],
        axisLine: {
          lineStyle: {
            type: 'solid',
            width: 1,
            color: '#fff'
          }
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: '#fff',
          fontSize: 26,
          interval: 0,
          fontFamily: 'Source Han Sans CN'
        }
      },
      xAxis: {
        type: 'value',
        splitLine: {
          show: true, // 确保分割线显示
          lineStyle: {
            color: '#fff',
            width: 1, // 分割线的宽度
            type: 'dashed' // 分割线的类型，默认为实线
          }
        },

        axisLabel: {
          padding: 30,
          color: '#fff',
          fontSize: 28,
          interval: 0
        }
      },
      series: [
        {
          data: [
            {
              value: props.resultValue.finishedCount,
              name: '已修复',
              itemStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0,
                      color: 'rgba(6, 38, 165, 0.17)' // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: 'rgba(33, 209, 255, 1)' // 100% 处的颜色
                    }
                  ]
                }
              },
              label: {
                show: true,
                position: 'right',
                formatter: '{c}',
                textStyle: {
                  fontSize: 24,
                  color: '#fff',
                  fontWeight: 600
                }
              }
            },
            {
              value: props.resultValue.notFinishedCount,
              name: '跟踪中',
              itemStyle: {
                color: {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 0,
                      color: 'rgba(6, 165, 143, 0.17)' // 0% 处的颜色
                    },
                    {
                      offset: 1,
                      color: 'rgba(33, 255, 255, 1)' // 100% 处的颜色
                    }
                  ]
                }
              },
              label: {
                show: true,
                position: 'right',
                formatter: '{c}',
                textStyle: {
                  fontSize: 24,
                  color: '#fff',
                  fontWeight: 600
                }
              }
            }
          ],
          barWidth: '50px',
          type: 'bar'
        }
      ]
    }
  })
</script>

<style scoped lang="scss">
  .top-chart-disease-page {
    width: 100%;
    height: 100%;
  }
</style>
