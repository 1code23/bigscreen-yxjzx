<!-- 巡检覆盖率 -->
<template>
  <div class="fraction-of-coverage">
    <div class="top-title">各专业本月任务完成率和当前任务路线覆盖率</div>
    <ItemCon :card-color="card1Color" :options="options" title="市政" name="人工巡检" @handle-click="handleClick"></ItemCon>
    <ItemCon :card-color="card2Color" :options="optionsTwo" title="环卫" name="车辆巡检" @handle-click="handleClick"></ItemCon>
    <ItemCon :card-color="card3Color" :options="optionsThree" title="绿化" name="专业巡检" @handle-click="handleClick"></ItemCon>
  </div>
</template>

<script setup>
  import { onUnmounted, ref } from 'vue'

  import ItemCon from './itemCon.vue'

  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  // #region 图表
  const card1Color = ref(['#77E3D1', '#16C8A4', '#008155'])
  const options = ref({
    tooltip: {
      backgroundColor: 'rgba(0,0,0,0.7)',
      textStyle: {
        color: '#fff',
        fontSize: 28
      }
    },
    grid: {
      width: '90%',
      left: '20px',
      height: '32px',
      bottom: 50
    },
    yAxis: {
      type: 'category',
      data: [''],

      axisLine: {
        lineStyle: {
          type: 'solid',
          width: 2,
          color: '#01A3FE'
        }
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: '#fff',
        fontSize: 28,
        interval: 0
      }
    },
    xAxis: {
      type: 'value',
      interval: 10,
      min: 0,
      max: 100,
      splitLine: {
        show: true, // 确保分割线显示
        lineStyle: {
          color: '#14618C', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
          width: 3 // 分割线的宽度
          // type: 'dashed' // 分割线的类型，默认为实线
        }
      },

      axisLabel: {
        color: '#9BE0FF',
        fontSize: 28,
        interval: 0
      }
    },
    series: [
      {
        data: [30],
        barWidth: '24px',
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
                color: '#0fc5a600' // 0% 处的颜色
              },
              {
                offset: 1,
                color: '#9CFFFF' // 100% 处的颜色
              }
            ]
          }
        },
        type: 'bar',
        stack: 'a',
        name: '2024-06-11'
      },
      {
        data: [30],
        barWidth: '24px',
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
                color: '#00A46100' // 0% 处的颜色
              },
              {
                offset: 1,
                color: '#16C8A4' // 100% 处的颜色
              }
            ]
          }
        },

        type: 'bar',
        stack: 'a',
        name: '2024-06-12'
      },
      {
        data: [20],
        barWidth: '24px',
        type: 'bar',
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
                color: '#06A54600' // 0% 处的颜色
              },
              {
                offset: 1,
                color: '#008155' // 100% 处的颜色
              }
            ]
          }
        },
        stack: 'a',
        name: '2024-06-13'
      }
    ]
  })
  // #endregion 图表

  // #region 第二个图表
  const card2Color = ref(['#77E3D1'])
  const optionsTwo = ref({
    tooltip: {
      backgroundColor: 'rgba(0,0,0,0.7)',
      textStyle: {
        color: '#fff',
        fontSize: 28
      }
    },
    grid: {
      width: '90%',
      left: '20px',
      height: '32px',
      bottom: 50
    },
    yAxis: {
      type: 'category',
      data: [''],

      axisLine: {
        lineStyle: {
          type: 'solid',
          width: 2,
          color: '#01A3FE'
        }
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: '#fff',
        fontSize: 28,
        interval: 0
      }
    },
    xAxis: {
      type: 'value',
      interval: 10,
      min: 0,
      max: 100,
      splitLine: {
        show: true, // 确保分割线显示
        lineStyle: {
          color: '#14618C', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
          width: 3 // 分割线的宽度
          // type: 'dashed' // 分割线的类型，默认为实线
        }
      },

      axisLabel: {
        color: '#9BE0FF',
        fontSize: 28,
        interval: 0
      }
    },
    series: [
      {
        data: [50],
        barWidth: '24px',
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
                color: '#0fc5a600' // 0% 处的颜色
              },
              {
                offset: 1,
                color: '#9CFFFF' // 100% 处的颜色
              }
            ]
          }
        },
        type: 'bar',
        stack: 'a',
        name: '2024-06-11'
      }
    ]
  })
  // #endregion 第二个图表

  // #region 第三个图表
  const card3Color = ref(['#77E3D1', '#16C8A4'])
  const optionsThree = ref({
    tooltip: {
      backgroundColor: 'rgba(0,0,0,0.7)',
      textStyle: {
        color: '#fff',
        fontSize: 28
      }
    },
    grid: {
      width: '90%',
      left: '20px',
      height: '32px',
      bottom: 50
    },
    yAxis: {
      type: 'category',
      data: [''],

      axisLine: {
        lineStyle: {
          type: 'solid',
          width: 2,
          color: '#01A3FE'
        }
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: '#fff',
        fontSize: 28,
        interval: 0
      }
    },
    xAxis: {
      type: 'value',
      interval: 10,
      min: 0,
      max: 100,
      splitLine: {
        show: true, // 确保分割线显示
        lineStyle: {
          color: '#14618C', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
          width: 3 // 分割线的宽度
          // type: 'dashed' // 分割线的类型，默认为实线
        }
      },

      axisLabel: {
        color: '#9BE0FF',
        fontSize: 28,
        interval: 0
      }
    },
    series: [
      {
        data: [50],
        barWidth: '24px',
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
                color: '#0fc5a600' // 0% 处的颜色
              },
              {
                offset: 1,
                color: '#9CFFFF' // 100% 处的颜色
              }
            ]
          }
        },
        type: 'bar',
        stack: 'a',
        name: '2024-06-11'
      },
      {
        data: [10],
        barWidth: '24px',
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
                color: '#00A46100' // 0% 处的颜色
              },
              {
                offset: 1,
                color: '#16C8A4' // 100% 处的颜色
              }
            ]
          }
        },

        type: 'bar',
        stack: 'a',
        name: '2024-06-12'
      }
    ]
  })
  // #endregion 第三个图表

  const handleClick = (params) => {
    removeDialog('currntTaskDetail')
    createPopWindow('currntTaskDetail', {
      left: '800px',
      top: '200px',
      tag: 'currntTaskDetail',
      closeFunc: () => {}
    })
  }
  onUnmounted(() => {
    removeDialog('currntTaskDetail')
  })
</script>

<style scoped lang="scss">
  .fraction-of-coverage {
    width: 696px;
    height: 709px;
    background: rgb(0 29 49 / 80%);
    border: 2px solid #009dbe;
    border-radius: 21px;
    .top-title {
      width: 696px;
      height: 55px;
      padding-left: 30px;
      margin-bottom: 15px;
      font-family: 'Source Han Sans CN';
      font-size: 24px;
      font-style: normal;
      font-weight: bold;
      line-height: 55px;
      color: #ffffff;
      text-align: left;
      text-transform: none;
      background: #009dbe;
      border-radius: 21px 21px 0 0;
    }
  }
</style>
