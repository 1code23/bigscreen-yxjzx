<!-- 评价指标 -->
<template>
  <div class="assessment-criteria">
    <XJHeaderCard title="设施技术状态评价总览"></XJHeaderCard>
    <ul>
      <li>
        <span class="name" style="padding-left: 15px">PCI优良率</span>
        <span class="num">
          <!-- {{ lib.store().screen.projectId == 103 ? '0%' : '100%' }} -->
          {{ pciGoodRate }}
        </span>
      </li>
      <li>
        <span class="name">总评等级</span>
        <span class="status green">
          <!-- {{ lib.store().screen.projectId == 103 ? '-' : '优' }} -->
          {{ leval }}
        </span>
      </li>
    </ul>
    <MyChart class="chart mt-10" width="100%" :height="height" :option="options"></MyChart>
  </div>
</template>

<script setup lang="jsx">
  import { computed, reactive, ref } from 'vue'
  import moment from 'moment'

  import TableCon from '@/components/TableCon/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  import MyChart from '@/components/MyChart/index.vue'

  import lib from '@/utils/lib'

  const { screen } = lib.store()
  const props = defineProps({
    height: {
      type: String,
      default: '640px'
    }
  })
  const optionsOther = computed(() => {
    const marksLines = [
      { name: '优', color: '#01F0FF', value: 56.5 },
      { name: '良', color: '#9787FFFF', value: 42.2 },
      { name: '合格', color: '#FFEF87FF', value: 1.3 },
      { name: '不合格', color: '#FF9C87', value: 0.05 }
    ].map((item) => {
      return {
        name: item.name,
        type: 'line',
        markLine: {
          lineStyle: {
            color: item.color,
            width: 2
          },
          label: {
            fontSize: 18,
            color: '#fff',
            formatter: ({ value }) => {
              return value + '%'
            }
          },
          data: [
            {
              name: '基准值',
              yAxis: item.value
            }
          ]
        }
      }
    })

    return {
      tooltip: {
        textStyle: {
          fontSize: 32,
          color: '#fff'
        },
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // 设置提示框背景颜色为半透明黑色
        borderWidth: 0,
        confine: true
      },
      legend: {
        // orient: 'vertical',
        // right: 0,
        // top: '40%',
        // top: '0',
        bottom: 0,
        // left: '40px',
        itemWidth: 18,
        itemHeight: 18,
        textStyle: {
          color: '#9CC7FF',
          fontSize: 26,
          lineHeight: 56
        }
        // data: ['2023/3/1', '2024/3/1']
      },
      grid: {
        // top: '6%',
        bottom: '100px'
        // left: '10%',
        // right: '15%'
      },
      xAxis: {
        type: 'category',
        data: ['基准值(2023年12月)', '2024年5月', '2024年6月', '2024年7月'],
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
          fontSize: 24,
          interval: 0,
          margin: 16
        }
      },
      yAxis: {
        type: 'value',
        max: 100,
        splitLine: {
          show: true, // 确保分割线显示
          lineStyle: {
            color: '#0C4154', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
            width: 1, // 分割线的宽度
            type: 'dashed' // 分割线的类型，默认为实线
          }
        },
        axisLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
            color: '#0C4154'
          }
        },
        axisLabel: {
          color: '#92C9FF',
          fontSize: 28,
          interval: 0,
          formatter: function (value, index) {
            return value + '%'
          }
        }
      },
      barCategoryGap: '20%',
      series: [
        {
          data: [56.5, '-', '-', 54.6],
          barWidth: '26px',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 1,
              x2: 0,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#1054987D' // 0% 处的颜色
                },
                {
                  offset: 0.5,
                  color: '#02EAFB' // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#01F0FF' // 100% 处的颜色
                }
              ]
            }
            // color: '#02EAFB',
            // borderColor: '#02EAFB'
          },
          label: {
            show: true,
            position: 'top',
            formatter: '{c}%',
            textStyle: {
              fontSize: 18,
              color: '#fff'
            }
          },
          barGap: '40%',
          type: 'bar',
          stack: '优',
          name: '优'
        },
        {
          data: [42.2, '-', '-', 45.4],
          barWidth: '24px',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 1,
              x2: 0,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#1054987D' // 0% 处的颜色
                },
                {
                  offset: 0.5,
                  color: '#5E45FE69' // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#9787FFFF' // 100% 处的颜色
                }
              ]
            }
          },
          label: {
            show: true,
            position: 'top',
            formatter: '{c}%',
            textStyle: {
              fontSize: 18,
              color: '#fff'
            }
          },
          barGap: '40%',
          type: 'bar',
          stack: '良',
          name: '良'
        },
        {
          data: [1.3, '-', '-', 0],
          barWidth: '24px',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 1,
              x2: 0,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#1054987D' // 0% 处的颜色
                },
                {
                  offset: 0.5,
                  color: '#FE9B4569' // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#FFEF87FF' // 100% 处的颜色
                }
              ]
            }
          },
          label: {
            show: true,
            position: 'top',
            formatter: '{c}%',
            textStyle: {
              fontSize: 18,
              color: '#fff'
            }
          },
          barGap: '40%',
          type: 'bar',
          stack: '合格',
          name: '合格'
        },
        {
          data: [0.05, '-', '-', 0],
          barWidth: '24px',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 1,
              x2: 0,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#FE774500' // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#FF9C87' // 100% 处的颜色
                }
              ]
            }
          },
          label: {
            show: true,
            position: 'top',
            formatter: '{c}%',
            textStyle: {
              fontSize: 18,
              color: '#fff'
            }
          },
          barGap: '40%',
          type: 'bar',
          stack: '不合格',
          name: '不合格'
        },
        ...marksLines
      ]
    }
  })
  const options103 = computed(() => {
    const marksLines = [
      { name: '优', color: '#01F0FF', value: 73.76 },
      { name: '良', color: '#9787FFFF', value: 23.6 },
      { name: '合格', color: '#FFEF87FF', value: 2.34 },
      { name: '不合格', color: '#FF9C87', value: 0.31 }
    ].map((item) => {
      return {
        name: item.name,
        type: 'line',
        markLine: {
          lineStyle: {
            color: item.color,
            width: 2
          },
          label: {
            fontSize: 18,
            color: '#fff',
            formatter: ({ value }) => {
              return value + '%'
            }
          },
          data: [
            {
              name: '基准值',
              yAxis: item.value
            }
          ]
        }
      }
    })

    return {
      tooltip: {
        textStyle: {
          fontSize: 32,
          color: '#fff'
        },
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // 设置提示框背景颜色为半透明黑色
        borderWidth: 0,
        confine: true
      },
      legend: {
        // orient: 'vertical',
        // right: 0,
        // top: '40%',
        // top: '0',
        bottom: 0,
        // left: '40px',
        itemWidth: 18,
        itemHeight: 18,
        textStyle: {
          color: '#9CC7FF',
          fontSize: 26,
          lineHeight: 56
        }
        // data: ['2023/3/1', '2024/3/1']
      },
      grid: {
        // height: '75%',
        // width: '85%',
        top: '6%',
        bottom: '15%',
        left: '10%',
        right: '15%'
        // bottom: 50
      },
      xAxis: {
        type: 'category',
        data: ['基准值(2023年12月)', '2024年9月', '2024年10月', '2024年11月'],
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
          fontSize: 24,
          interval: 0,
          margin: 16
        }
      },
      yAxis: {
        type: 'value',
        max: 100,
        splitLine: {
          show: true, // 确保分割线显示
          lineStyle: {
            color: '#0C4154', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
            width: 1, // 分割线的宽度
            type: 'dashed' // 分割线的类型，默认为实线
          }
        },
        axisLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
            color: '#0C4154'
          }
        },
        axisLabel: {
          color: '#92C9FF',
          fontSize: 28,
          interval: 0,
          formatter: function (value, index) {
            return value + '%'
          }
        }
      },
      barCategoryGap: '20%',
      series: [
        {
          data: [73.76, '-', '-', '-'],
          barWidth: '26px',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 1,
              x2: 0,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#1054987D' // 0% 处的颜色
                },
                {
                  offset: 0.5,
                  color: '#02EAFB' // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#01F0FF' // 100% 处的颜色
                }
              ]
            }
            // color: '#02EAFB',
            // borderColor: '#02EAFB'
          },
          label: {
            show: true,
            position: 'top',
            formatter: '{c}%',
            textStyle: {
              fontSize: 18,
              color: '#fff'
            }
          },
          barGap: '40%',
          type: 'bar',
          stack: '优',
          name: '优'
        },
        {
          data: [23.6, '-', '-', '-'],
          barWidth: '24px',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 1,
              x2: 0,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#1054987D' // 0% 处的颜色
                },
                {
                  offset: 0.5,
                  color: '#5E45FE69' // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#9787FFFF' // 100% 处的颜色
                }
              ]
            }
          },
          label: {
            show: true,
            position: 'top',
            formatter: '{c}%',
            textStyle: {
              fontSize: 18,
              color: '#fff'
            }
          },
          barGap: '40%',
          type: 'bar',
          stack: '良',
          name: '良'
        },
        {
          data: [2.34, '-', '-', '-'],
          barWidth: '24px',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 1,
              x2: 0,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#1054987D' // 0% 处的颜色
                },
                {
                  offset: 0.5,
                  color: '#FE9B4569' // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#FFEF87FF' // 100% 处的颜色
                }
              ]
            }
          },
          label: {
            show: true,
            position: 'top',
            formatter: '{c}%',
            textStyle: {
              fontSize: 18,
              color: '#fff'
            }
          },
          barGap: '40%',
          type: 'bar',
          stack: '合格',
          name: '合格'
        },
        {
          data: [0.31, '-', '-', '-'],
          barWidth: '24px',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 1,
              x2: 0,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#FE774500' // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#FF9C87' // 100% 处的颜色
                }
              ]
            }
          },
          label: {
            show: true,
            position: 'top',
            formatter: '{c}%',
            textStyle: {
              fontSize: 18,
              color: '#fff'
            }
          },
          barGap: '40%',
          type: 'bar',
          stack: '不合格',
          name: '不合格'
        },
        ...marksLines
      ]
    }
  })
  const options = ref(null)
  // const options = computed(() => {
  //   const listOther = [
  //     { name: '优', color: '#01F0FF', value: 56.5 },
  //     { name: '良', color: '#9787FFFF', value: 42.2 },
  //     { name: '合格', color: '#FFEF87FF', value: 1.3 },
  //     { name: '不合格', color: '#FF9C87', value: 0.05 }
  //   ]
  //   const listNameOther = ['基准值(2023年12月)', '2024年5月', '2024年6月', '2024年7月']
  //   const list103 = [
  //     { name: '优', color: '#01F0FF', value: 73.76 },
  //     { name: '良', color: '#9787FFFF', value: 23.6 },
  //     { name: '合格', color: '#FFEF87FF', value: 2.34 },
  //     { name: '不合格', color: '#FF9C87', value: 0.31 }
  //   ]
  //   const listName103 = ['基准值(2023年12月)', '2024年5月', '2024年6月', '2024年7月', '2024年8月', '2024年9月', '2024年10月', '2024年11月']

  //   const list = lib.store().screen.projectId == 103 ? list103 : listOther
  //   const listName = lib.store().screen.projectId == 103 ? listName103 : listNameOther
  //   const marksLines = list.map((item) => {
  //     return {
  //       name: item.name,
  //       type: 'line',
  //       markLine: {
  //         lineStyle: {
  //           color: item.color,
  //           width: 2
  //         },
  //         label: {
  //           fontSize: 18,
  //           color: '#fff',
  //           formatter: ({ value }) => {
  //             return value + '%'
  //           }
  //         },
  //         data: [
  //           {
  //             name: '基准值',
  //             yAxis: item.value
  //           }
  //         ]
  //       }
  //     }
  //   })

  //   return {
  //     tooltip: {
  //       textStyle: {
  //         fontSize: 32,
  //         color: '#fff'
  //       },
  //       backgroundColor: 'rgba(0, 0, 0, 0.5)', // 设置提示框背景颜色为半透明黑色
  //       borderWidth: 0,
  //       confine: true
  //     },
  //     legend: {
  //       // orient: 'vertical',
  //       // right: 0,
  //       // top: '40%',
  //       // top: '0',
  //       bottom: 0,
  //       // left: '40px',
  //       itemWidth: 18,
  //       itemHeight: 18,
  //       textStyle: {
  //         color: '#9CC7FF',
  //         fontSize: 26,
  //         lineHeight: 56
  //       }
  //       // data: ['2023/3/1', '2024/3/1']
  //     },
  //     grid: {
  //       // height: '75%',
  //       // width: '85%',
  //       top: '6%',
  //       bottom: '15%',
  //       left: '10%',
  //       right: '15%'
  //       // bottom: 50
  //     },
  //     xAxis: {
  //       type: 'category',
  //       data: listName,
  //       axisLine: {
  //         lineStyle: {
  //           type: 'dashed',
  //           color: '#0C4154'
  //         }
  //       },
  //       axisTick: {
  //         show: false
  //       },
  //       axisLabel: {
  //         color: '#fff',
  //         fontSize: 24,
  //         interval: 0,
  //         margin: 16
  //       }
  //     },
  //     yAxis: {
  //       type: 'value',
  //       max: 100,
  //       splitLine: {
  //         show: true, // 确保分割线显示
  //         lineStyle: {
  //           color: '#0C4154', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
  //           width: 1, // 分割线的宽度
  //           type: 'dashed' // 分割线的类型，默认为实线
  //         }
  //       },
  //       axisLine: {
  //         show: true,
  //         lineStyle: {
  //           type: 'dashed',
  //           color: '#0C4154'
  //         }
  //       },
  //       axisLabel: {
  //         color: '#92C9FF',
  //         fontSize: 28,
  //         interval: 0,
  //         formatter: function (value, index) {
  //           return value + '%'
  //         }
  //       }
  //     },
  //     barCategoryGap: '20%',
  //     series: [
  //       {
  //         data: [56.5, '-', '-', 54.6],
  //         barWidth: '26px',
  //         itemStyle: {
  //           color: {
  //             type: 'linear',
  //             x: 0,
  //             y: 1,
  //             x2: 0,
  //             y2: 0,
  //             colorStops: [
  //               {
  //                 offset: 0,
  //                 color: '#1054987D' // 0% 处的颜色
  //               },
  //               {
  //                 offset: 0.5,
  //                 color: '#02EAFB' // 0% 处的颜色
  //               },
  //               {
  //                 offset: 1,
  //                 color: '#01F0FF' // 100% 处的颜色
  //               }
  //             ]
  //           }
  //           // color: '#02EAFB',
  //           // borderColor: '#02EAFB'
  //         },
  //         label: {
  //           show: true,
  //           position: 'top',
  //           formatter: '{c}%',
  //           textStyle: {
  //             fontSize: 18,
  //             color: '#fff'
  //           }
  //         },
  //         barGap: '40%',
  //         type: 'bar',
  //         stack: '优',
  //         name: '优'
  //       },
  //       {
  //         data: [42.2, '-', '-', 45.4],
  //         barWidth: '24px',
  //         itemStyle: {
  //           color: {
  //             type: 'linear',
  //             x: 0,
  //             y: 1,
  //             x2: 0,
  //             y2: 0,
  //             colorStops: [
  //               {
  //                 offset: 0,
  //                 color: '#1054987D' // 0% 处的颜色
  //               },
  //               {
  //                 offset: 0.5,
  //                 color: '#5E45FE69' // 0% 处的颜色
  //               },
  //               {
  //                 offset: 1,
  //                 color: '#9787FFFF' // 100% 处的颜色
  //               }
  //             ]
  //           }
  //         },
  //         label: {
  //           show: true,
  //           position: 'top',
  //           formatter: '{c}%',
  //           textStyle: {
  //             fontSize: 18,
  //             color: '#fff'
  //           }
  //         },
  //         barGap: '40%',
  //         type: 'bar',
  //         stack: '良',
  //         name: '良'
  //       },
  //       {
  //         data: [1.3, '-', '-', 0],
  //         barWidth: '24px',
  //         itemStyle: {
  //           color: {
  //             type: 'linear',
  //             x: 0,
  //             y: 1,
  //             x2: 0,
  //             y2: 0,
  //             colorStops: [
  //               {
  //                 offset: 0,
  //                 color: '#1054987D' // 0% 处的颜色
  //               },
  //               {
  //                 offset: 0.5,
  //                 color: '#FE9B4569' // 0% 处的颜色
  //               },
  //               {
  //                 offset: 1,
  //                 color: '#FFEF87FF' // 100% 处的颜色
  //               }
  //             ]
  //           }
  //         },
  //         label: {
  //           show: true,
  //           position: 'top',
  //           formatter: '{c}%',
  //           textStyle: {
  //             fontSize: 18,
  //             color: '#fff'
  //           }
  //         },
  //         barGap: '40%',
  //         type: 'bar',
  //         stack: '合格',
  //         name: '合格'
  //       },
  //       {
  //         data: [0.05, '-', '-', 0],
  //         barWidth: '24px',
  //         itemStyle: {
  //           color: {
  //             type: 'linear',
  //             x: 0,
  //             y: 1,
  //             x2: 0,
  //             y2: 0,
  //             colorStops: [
  //               {
  //                 offset: 0,
  //                 color: '#FE774500' // 0% 处的颜色
  //               },
  //               {
  //                 offset: 1,
  //                 color: '#FF9C87' // 100% 处的颜色
  //               }
  //             ]
  //           }
  //         },
  //         label: {
  //           show: true,
  //           position: 'top',
  //           formatter: '{c}%',
  //           textStyle: {
  //             fontSize: 18,
  //             color: '#fff'
  //           }
  //         },
  //         barGap: '40%',
  //         type: 'bar',
  //         stack: '不合格',
  //         name: '不合格'
  //       },
  //       ...marksLines
  //     ]
  //   }
  // })
  const pciGoodRate = ref('-')
  const leval = ref('-')

  const getData = (val) => {
    // 如果val为空，则默认本月
    if (!val) {
      val = moment().format('YYYY-MM')
    }
    const startDate = moment(val).format('YYYY-MM-DD 00:00:00')
    const endDate = moment(val).endOf('month').format('YYYY-MM-DD 23:59:59')
    // 获取评价总览
    lib.api.bigScreenEvaluateApi.evaluateManageResultAvg({ startDate, endDate, roadType: lib.store().screen.selectedRoadType }).then((res) => {
      if (res.success) {
        pciGoodRate.value = res?.result?.pciGoodRate ? (res.result.pciGoodRate * 100).toFixed(1) + '%' : '-%'
        leval.value = res?.result?.level ?? '-'
      }
    })

    const colorsMap = [
      [
        {
          offset: 0,
          color: '#1054987D' // 0% 处的颜色
        },
        {
          offset: 0.5,
          color: '#02EAFB' // 0% 处的颜色
        },
        {
          offset: 1,
          color: '#01F0FF' // 100% 处的颜色
        }
      ],
      [
        {
          offset: 0,
          color: '#1054987D' // 0% 处的颜色
        },
        {
          offset: 0.5,
          color: '#5E45FE69' // 0% 处的颜色
        },
        {
          offset: 1,
          color: '#9787FFFF' // 100% 处的颜色
        }
      ],
      [
        {
          offset: 0,
          color: '#1054987D' // 0% 处的颜色
        },
        {
          offset: 0.5,
          color: '#FE9B4569' // 0% 处的颜色
        },
        {
          offset: 1,
          color: '#FFEF87FF' // 100% 处的颜色
        }
      ],
      [
        {
          offset: 0,
          color: '#FE774500' // 0% 处的颜色
        },
        {
          offset: 1,
          color: '#FF9C87' // 100% 处的颜色
        }
      ],
      {
        offset: 0,
        color: '##d734577D' // 0% 处的颜色
      },
      {
        offset: 0.5,
        color: '#d7002f69' // 0% 处的颜色
      },
      {
        offset: 1,
        color: '#d7002f' // 100% 处的颜色
      }
    ]
    const start = moment(val).subtract(3, 'month').format('YYYY-MM-DD 00:00:00')
    const end = moment(val).endOf('month').format('YYYY-MM-DD 23:59:59')
    // 获取图表数据
    lib.api.bigScreenEvaluateApi.pciLatestAvgEvaluate({ startDate: start, endDate: end, roadType: lib.store().screen.selectedRoadType }).then((res) => {
      if (res.success && res.result) {
        const seriesData = res.result.data.map((_, _index) => {
          return {
            data: _.data || [],
            barWidth: '26px',
            itemStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 1,
                x2: 0,
                y2: 0,
                colorStops: colorsMap[_index]
              }
            },
            label: {
              show: true,
              position: 'top',
              formatter: function (params) {
                if (params.value > 0) {
                  return params.value + '%'
                } else {
                  return ''
                }
              },
              textStyle: {
                fontSize: 18,
                color: '#fff'
              }
            },
            barGap: '40%',
            type: 'bar',
            stack: _.name,
            name: _.name
          }
        })
        options.value = {
          tooltip: {
            textStyle: {
              fontSize: 32,
              color: '#fff'
            },
            backgroundColor: 'rgba(0, 0, 0, 0.5)', // 设置提示框背景颜色为半透明黑色
            borderWidth: 0,
            confine: true
          },
          legend: {
            // orient: 'vertical',
            // right: 0,
            // top: '40%',
            // top: '0',
            bottom: 0,
            // left: '40px',
            itemWidth: 18,
            itemHeight: 18,
            textStyle: {
              color: '#9CC7FF',
              fontSize: 26,
              lineHeight: 56
            }
            // data: ['2023/3/1', '2024/3/1']
          },
          grid: {
            // top: '6%',
            bottom: '100px'
            // left: '10%',
            // right: '15%'
          },
          xAxis: {
            type: 'category',
            data: res.result.title,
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
              fontSize: 24,
              interval: 0,
              margin: 16
            }
          },
          yAxis: {
            type: 'value',
            max: 100,
            splitLine: {
              show: true, // 确保分割线显示
              lineStyle: {
                color: '#0C4154', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
                width: 1, // 分割线的宽度
                type: 'dashed' // 分割线的类型，默认为实线
              }
            },
            axisLine: {
              show: true,
              lineStyle: {
                type: 'dashed',
                color: '#0C4154'
              }
            },
            axisLabel: {
              color: '#92C9FF',
              fontSize: 28,
              interval: 0,
              formatter: function (value, index) {
                return value + '%'
              }
            }
          },
          barCategoryGap: '20%',
          series: seriesData
        }
      }
    })
  }

  watch(
    () => screen.yearMonthValue,
    (val) => {
      if (val) {
        getData(val)
      } else {
        pciGoodRate.value = '-'
        leval.value = '-'
        options.value = {}
      }
    },
    {
      immediate: true
    }
  )
  watch(
    () => [lib.store().screen.selectedRoadType],
    () => {
      getData(lib.store().screen.yearMonthValue)
    }
  )
</script>

<style scoped lang="scss">
  .assessment-criteria {
    // height: 1196px;
    ul {
      display: flex;
      justify-content: space-between;
      padding-top: 10px;
      li {
        display: flex;
        justify-content: space-between;
        width: 396px;
        height: 81px;
        line-height: 81px;
        background: url('@/assets/ScreenRight/OverviewPage/liItemBg.png');
        > span {
          display: inline-block;
        }
        .name {
          width: 190px;
          padding-left: 40px;
          font-family: 'Alibaba PuHuiTi';
          font-size: 36px;
          font-style: normal;
          font-weight: 400;
          color: #d7ebf8;
          text-align: left;
          text-transform: none;
        }
        .num {
          margin-right: 10px;
          font-family: PangMenZhengDao;
          font-size: 50px;
          font-style: normal;
          font-weight: 400;
          color: #3ee5ff;
          text-align: left;
          text-transform: none;
        }
        .green {
          margin-right: 80px;
          font-family: PangMenZhengDao;
          font-size: 52px;
          font-style: normal;
          font-weight: 400;
          color: #00ff47;
          text-align: right;
          text-transform: none;
          letter-spacing: 4px;
        }
      }
    }
  }
</style>
