<template>
  <div class="item-chart-disease-tracking">
    <MyChart ref="myChartRef" class="chart mt-10" width="800px" height="550px" :option="options"></MyChart>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'
  import * as echarts from 'echarts'

  import MyChart from '@/components/MyChart/index.vue'

  const options = ref({
    // backgroundColor: 'RGBA(3, 36, 70, 0.5)', // 背景色
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        // 坐标轴指示器，坐标轴触发有效
        type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
      }
    },
    grid: {
      left: '4%',
      right: '4%',
      bottom: '10%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      data: ['变形', '松散', '裂缝', '其他'],
      triggerEvent: true,
      axisTick: {
        show: false
      },
      axisLine: {
        show: false
      },
      axisLabel: {
        show: true,
        rotate: 0,
        interval: 0,
        textStyle: {
          padding: [14, 0, 0, 0],
          fontSize: 28,
          color: 'rgba(255,255,255,1)'
        }
      }
    },
    yAxis: {
      // name: '单位：个数',
      triggerEvent: true,
      nameTextStyle: {
        color: 'rgba(255,255,255,1)',
        fontSize: 16,
        padding: [0, 0, 10, -20]
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(255,255,255,.1)'
        }
      },
      axisTick: {
        show: false
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: 'rgba(255,255,255,.1)'
        }
      },
      axisLabel: {
        show: true,
        textStyle: {
          color: '#fff',
          fontSize: 26
        }
      }
    },
    // color: ["#e54035"],
    series: [
      {
        name: '数量',
        barMinHeight: 10,
        type: 'pictorialBar',
        barCategoryGap: '60%',
        symbol: 'path://M858.534 748.991h-693.72L286.99 253.032h449.367z',
        itemStyle: {
          normal: {
            // barBorderRadius: 5,
            // 渐变色
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(0, 203, 255, 0.63)'
              },

              {
                offset: 1,
                color: 'rgba(0, 88, 177, 0.3)'
              }
            ])
          }
        },
        label: {
          normal: {
            show: true,
            position: 'top',
            textStyle: {
              color: '#fff',
              fontSize: 20
            }
          }
        },
        data: [12, 5, 43, 15],
        z: 10
      }
      // {
      //     name: 'hill',
      //     type: 'bar',
      //     barWidth: '20%',
      //     // symbol: 'path://M0,10 L10,10 C5.5,10 5.5,5 5,0 C4.5,5 4.5,10 0,10 z',
      //     itemStyle: {
      //         normal: {
      //             color: 'rgba(11,47,68,.8)'
      //         }
      //     },
      //     data: [100, 100, 100],
      //     z: 9
      // }
    ]
  })
</script>

<style scoped lang="scss">
  .item-chart-disease-tracking {
  }
</style>
