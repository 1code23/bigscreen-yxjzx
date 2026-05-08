<template>
  <div class="top-con flex justify-between">
    <div class="left">
      <div class="text">高风险病害数</div>
      <img class="mt49" src="../../../../../../../../assets/ScreenRight/DiseasePage/icon.png" alt="" />
      <div class="num">
        <span>{{ diseaseCount?.totalCount }}</span>
        <span class="ml9 text-37 c-#fff">条</span>
      </div>
    </div>
    <div class="right">
      <MyChart ref="myChartRef" class="chart" width="537px" height="162px" :option="options"></MyChart>
      <img class="chart-bottom-img" src="@/assets/ChartImg/chart-bottom2.png" />
    </div>
  </div>
</template>

<script setup>
  import MyChart from '@/components/MyChart/index.vue'
  const props = defineProps({
    diseaseCount: {
      type: Object,
      default: () => {}
    }
  })
  const myChartRef = ref(null)
  const emits = defineEmits(['selectType'])
  const options = computed(() => {
    const categoryData = ['未处置', '已处置']
    const chartdata = [props.diseaseCount.unfixedCount, props.diseaseCount.fixedCount]
    const colorList = [
      {
        left: ['rgba(163, 163, 163, 0.17)', '#D6D6D6'],
        right: ['rgba(118, 118, 118, 0)', '#ACACAC'],
        top: '#F0F0F0',
        leftActive: ['rgba(163, 163, 163, 0.4)', '#D6D6D6'],
        rightActive: ['rgba(118, 118, 118, 0.2)', '#ACACAC']
      },
      {
        left: ['rgba(6, 165, 143, 0.17)', '#21FFFF'],
        right: ['rgba(0, 241, 183, 0)', '#00FFCB'],
        top: '#82FFF7',
        leftActive: ['rgba(6, 165, 143, 0.4)', '#21FFFF'],
        rightActive: ['rgba(0, 241, 183, 0.2)', '#00FFCB']
      }
    ]
    return {
      grid: {
        containLabel: true,
        left: 0,
        right: 40,
        bottom: 1,
        top: 20
      },
      xAxis: {
        axisLabel: {
          show: false,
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
        inverse: true,
        axisLabel: {
          color: '#ffffff',
          fontSize: 26,
          margin: 12,
          formatter: function (value) {
            // 判断是否为 '已处置'，如果是则返回绿色的标签
            if (value === '已处置') {
              return '{green|' + value + '}'
            }
            return value // 否则返回默认文本
          },
          rich: {
            green: {
              color: '#00FFFF',
              fontSize: 26,
              margin: 12
            }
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
          data: chartdata.map((value, index) => ({
            value: value,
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
                    color: colorList[index].left[1]
                  },
                  {
                    offset: 1,
                    color: colorList[index].left[0]
                  }
                ]
              },
              emphasis: {
                color: {
                  x: 1,
                  y: 0,
                  x2: 0,
                  y2: 0,
                  type: 'linear',
                  colorStops: [
                    {
                      offset: 0,
                      color: colorList[index].leftActive[1]
                    },
                    {
                      offset: 1,
                      color: colorList[index].leftActive[0]
                    }
                  ]
                }
              }
            }
          })),
          label: {
            show: true,
            position: 'right',
            color: '#FFFFFF', // 柱状图标签颜色
            fontSize: 22,
            fontStyle: 'bold',
            offset: [10, 10]
          },
          type: 'bar',
          barWidth: 20,
          barGap: '0%'
        },
        {
          data: chartdata.map((value, index) => ({
            value: value,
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
                    color: colorList[index].right[1]
                  },
                  {
                    offset: 1,
                    color: colorList[index].right[0]
                  }
                ]
              },
              emphasis: {
                color: {
                  x: 1,
                  y: 0,
                  x2: 0,
                  y2: 0,
                  type: 'linear',
                  colorStops: [
                    {
                      offset: 0,
                      color: colorList[index].rightActive[1]
                    },
                    {
                      offset: 1,
                      color: colorList[index].rightActive[0]
                    }
                  ]
                }
              }
            }
          })),
          type: 'bar',
          barWidth: 20
        },
        {
          data: chartdata.map((value, index) => ({
            value: value,
            itemStyle: {
              color: colorList[index].top
            }
          })),
          type: 'pictorialBar',
          symbolPosition: 'end',
          symbol: 'diamond',
          symbolOffset: ['50%', 0],
          symbolSize: [26, 40],
          label: {
            show: false
          },
          z: 10
        }
      ],
      tooltip: {
        show: true,
        textStyle: {
          fontSize: 28
        },
        formatter: '{b}: {c0}'
      }
    }
  })
  const selectTypeCode = ref(null)
  onMounted(() => {
    const echValue = myChartRef.value.getInstance()
    echValue.on('click', (params) => {
      const { dataIndex } = params
      const obj = {
        未处置: 'unfixed',
        已处置: 'fixed',
        全部: 'total'
      }
      const selectCode = obj[params.name]
      for (let i = 0; i < 2; i++) {
        echValue.dispatchAction({
          type: 'downplay',
          seriesIndex: 0,
          dataIndex: i
        })
        echValue.dispatchAction({
          type: 'downplay',
          seriesIndex: 1,
          dataIndex: i
        })
        echValue.dispatchAction({
          type: 'downplay',
          seriesIndex: 2,
          dataIndex: i
        })
      }
      if (selectTypeCode.value == selectCode) {
        selectTypeCode.value = 'total'
      } else {
        selectTypeCode.value = selectCode
        echValue.dispatchAction({
          type: 'highlight',
          seriesIndex: 0,
          dataIndex: dataIndex
        })
        echValue.dispatchAction({
          type: 'highlight',
          seriesIndex: 1,
          dataIndex: dataIndex
        })
        echValue.dispatchAction({
          type: 'highlight',
          seriesIndex: 2,
          dataIndex: dataIndex
        })
      }
      emits('selectType', selectTypeCode.value)
    })
  })
</script>

<style lang="scss" scoped>
  .top-con {
    width: 814px;
    height: 179px;
    .left {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      .text {
        width: 215px;
        height: 59px;
        font-family: 'Source Han Sans SC';
        font-size: 31px;
        font-weight: bold;
        line-height: 59px;
        color: #ffffff;
        text-align: center;
        background: url('@/assets/ScreenRight/DiseasePage/iconBg.png') no-repeat;
        background-size: 100% 100%;
      }
      .num {
        position: absolute;
        bottom: 40px;
        font-family: 'Source Han Sans SC';
        :nth-child(1) {
          font-family: PangMenZhengDao;
          font-size: 63px;
          font-weight: 400;
          color: #00f6ff;
        }
      }
    }
    .right {
      position: relative;
      .chart-bottom-img {
        position: absolute;
        bottom: 0;
      }
    }
  }
</style>
