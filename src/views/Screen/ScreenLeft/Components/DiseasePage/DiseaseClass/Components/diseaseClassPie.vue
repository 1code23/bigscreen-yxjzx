<template>
  <div class="disease-class-pie-container">
    <MyChart v-if="!showDetail" ref="myChartInstance" width="900px" height="280px" :option="option1"></MyChart>
    <MyChart v-if="showDetail" width="900px" height="280px" :option="option2" @click="handleClick"></MyChart>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'
  import * as echarts from 'echarts'

  import MyChart from '@/components/MyChart/index.vue'
  // const props = defineProps({
  //   chartDatas: { Array, default: () => [] },
  //   selectedType: { String, default: '' },
  //   selectedTypeColor: { String, default: '' }
  // })
  const myChartInstance = ref(null)
  const showDetail = ref(false)
  const data = [
    { value: 125, name: '裂缝' },
    { value: 241, name: '变形' },
    { value: 141, name: '松弛' },
    { value: 21, name: '其他' }
  ]
  const option1 = ref({
    tooltip: {
      appendToBody: true,
      textStyle: {
        fontSize: 32
      }
    },
    graphic: [
      {
        type: 'group',
        left: '23%',
        top: 'center',
        width: 65,
        height: 65,
        children: [
          {
            type: 'text',
            // top: '100%',
            style: {
              text: '病害',
              fontFamily: 'YouSheBiaoTiHei',
              fill: '#ffffff',
              fontSize: 64
            }
          },
          {
            type: 'text',
            top: '100%',
            style: {
              text: '分类',
              fontFamily: 'YouSheBiaoTiHei',
              fill: '#ffffff',
              fontSize: 64
            }
          }
        ]
      }
    ],
    legend: {
      orient: 'vertical',
      right: 0,
      top: '10%',
      icon: 'rect',
      textStyle: {
        rich: {
          a: {
            padding: [0, 61, 0, 30],
            fontFamily: 'Alibaba PuHuiTi',
            fontSize: 32,
            color: '#FFFFFF'
          },
          b: {
            fontSize: 48,
            color: '#2A8CFF'
          },
          c: {
            fontSize: 48,
            color: '#01C6F8'
          },
          d: {
            fontSize: 48,
            color: '#BCB400'
          },
          e: {
            fontSize: 48,
            color: '#DC6A17'
          }
        }
      },
      itemWidth: 21,
      itemHeight: 21,
      formatter: function (name) {
        const total = data.reduce((acc, item) => acc + item.value, 0)
        const target = data.find((item) => item.name === name)?.value || 0
        const percent = ((target / total) * 100).toFixed(2)
        const variables = {
          裂缝: 'b',
          变形: 'c',
          松弛: 'd',
          其他: 'e'
        }
        return `{a|${name}}{${variables[name]}|${percent}%}`
      }
    },
    series: [
      {
        name: '病害分类',
        type: 'pie',
        center: ['30%', '60%'],
        radius: [120, 130],
        padAngle: 5,
        itemStyle: {
          borderRadius: '0%',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          borderWidth: 2
        },
        bottom: 30,
        hoverAnimation: false,
        color: ['#2A8CFF', '#01C6F8', '#BCB400', '#DC6A17'],
        data: data,
        label: {
          show: false
        },
        labelLine: {
          show: false
        }
      }
    ]
  })
  const option2 = ref({
    grid: {
      top: '25%',
      left: '5%',
      bottom: '5%',
      right: '5%',
      containLabel: true
    },
    tooltip: {
      show: true
    },
    animation: false,
    xAxis: [
      {
        type: 'category',
        data: ['纵向裂缝', '横向裂缝', '块裂', '龟裂'],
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
        axisLabel: {
          textStyle: {
            color: '#fff',
            fontSize: 32,
            fontFamily: 'Alibaba PuHuiTi'
          },
          margin: 18
        }
      }
    ],
    yAxis: [
      {
        type: 'value',
        name: '',
        axisTick: {
          show: true
        },
        minInterval: 20,
        splitLine: {
          lineStyle: {
            color: '#fff',
            type: [10, 5],
            dashOffset: 0
          }
        },
        axisLine: {
          show: true,
          lineStyle: {
            type: [10, 5]
          }
        },
        axisLabel: {
          show: true,
          textStyle: {
            color: '#fff',
            fontSize: 28,
            fontFamily: 'Alibaba PuHuiTi'
          }
        }
      }
    ],
    series: [
      {
        name: '',
        type: 'pictorialBar',
        symbolSize: [40, 10],
        symbolOffset: [0, -6], // 上部椭圆
        symbolPosition: 'end',
        z: 12,
        // "barWidth": "0",
        label: {
          normal: {
            show: true,
            position: 'top',
            // "formatter": "{c}%"
            fontSize: 32,
            fontWeight: 400,
            color: '#AEE7FF'
          }
        },
        color: '#2DB1EF',
        data: []
      },
      {
        name: '',
        type: 'pictorialBar',
        symbolSize: [40, 10],
        symbolOffset: [0, 7], // 下部椭圆
        // "barWidth": "20",
        z: 12,
        color: '#2DB1EF',
        data: []
      },
      {
        name: '',
        type: 'pictorialBar',
        symbolSize: function (d) {
          return d > 0 ? [50, 15] : [0, 0]
        },
        symbolOffset: [0, 12], // 下部内环
        z: 10,
        itemStyle: {
          normal: {
            color: 'transparent',
            borderColor: '#2EA9E5',
            borderType: 'solid',
            borderWidth: 1
          }
        },
        data: []
      },
      {
        name: '',
        type: 'pictorialBar',
        symbolSize: [70, 20],
        symbolOffset: [0, 18], // 下部外环
        z: 10,
        itemStyle: {
          normal: {
            color: 'transparent',
            borderColor: '#19465D',
            borderType: 'solid',
            borderWidth: 2
          }
        },
        data: []
      },
      {
        type: 'bar',
        // silent: true,
        barWidth: '40',
        barGap: '10%', // Make series be overlap
        barCateGoryGap: '10%',
        itemStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(0,255,240,0)'
              },
              {
                offset: 0.7,
                color: 'rgba(13,157,166,0.4)'
              },
              {
                offset: 1,
                color: 'rgba(13,92,166,0.91)'
              }
            ]),
            opacity: 0.8
          }
        },
        data: []
      }
    ]
  })
  watch(
    () => myChartInstance.value,
    () => {
      myChartInstance.value?.getInstance().on('click', function (params) {
        switch (params.name) {
          case '裂缝':
            option2.value.series.forEach((item) => {
              item.data = [10, 20, 30, 40]
            })
            break
          case '变形':
            // option2.series[0].data = [15, 25, 35, 45]
            break
          case '松弛':
            // option2.series[0].data = [5, 15, 25, 35]
            break
          case '其他':
            // option2.series[0].data = [12, 22, 32, 42]
            break
          default:
            return
        }
        showDetail.value = true
      })
    },
    { immediate: true, deep: true }
  )
  const handleClick = () => {
    if (showDetail.value) {
      showDetail.value = false
    }
  }
</script>

<style lang="scss" scoped>
  .disease-class-pie-container {
    width: 100%;
    margin-top: 30px;
  }
</style>
