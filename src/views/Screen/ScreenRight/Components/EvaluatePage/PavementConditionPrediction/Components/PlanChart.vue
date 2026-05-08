<!--
 * @Author: yaozhen 2714399507@qq.com
 * @Date: 2024-07-26 16:57:27
 * @LastEditors: yaozhen 2714399507@qq.com
 * @LastEditTime: 2024-07-27 17:03:11
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenRight\Components\EvaluatePage\PavementConditionPrediction\Components\PlanChart.vue
 * @Description: 路面性能退化曲线图表
 *
-->
<template>
  <div class="plan-chart-container">
    <div class="chart-box">
      <MyChart class="chart" width="100%" height="508px" :option="chartOption"></MyChart>
      <img class="chart-bottom-img" src="@/assets/ChartImg/chart-bottom.png" />
    </div>
  </div>
</template>
<script setup>
  import MyChart from '@/components/MyChart/index.vue'
  const chartOption = ref({
    tooltip: {
      trigger: 'axis',
      textStyle: {
        fontSize: 24,
        color: '#fff' // 设置提示框文字颜色为白色
      },
      backgroundColor: 'rgba(0, 0, 0, 0.5)', // 设置提示框背景颜色为半透明黑色
      borderWidth: 0
    },
    legend: {
      itemStyle: { opacity: 0 },
      textStyle: {
        color: '#9CC7FF',
        fontSize: 17,
        fontFamily: 'Source Han Sans C',
        lineHeight: 23,
        padding: [0, 9]
      },
      data: ['日常养护方案\n性能衰变曲线', '日常养护+大修方\n案性能变化曲线', '全生命养护规划方\n案性能衰变曲线']
    },
    grid: {
      containLabel: true,
      left: 0,
      right: 20,
      bottom: 0,
      top: 80
    },
    xAxis: {
      data: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
      type: 'category',
      boundaryGap: false,
      splitLine: {
        show: true, // 确保分割线显示
        lineStyle: {
          color: '#97A1AE', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
          width: 1 // 分割线的宽度
        }
      },
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: '#fff',
        fontSize: 19,
        margin: 17
      }
    },
    yAxis: {
      min: 40,
      max: 100,
      type: 'value',
      splitLine: {
        show: true, // 确保分割线显示
        lineStyle: {
          color: '#A7CCFF', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
          width: 1, // 分割线的宽度
          type: 'dashed' // 分割线的类型，默认为实线
        }
      },
      axisLine: {
        show: false
      },
      axisLabel: {
        color: '#fff',
        fontSize: 22,
        margin: 13
      }
    },
    series: [
      {
        data: [100, 100, 100, 98, 80, 70, 60, 50, 45, 44, 41, 39, 38, 37, 36, 33, 30, 29, 28, 25, 20],
        lineStyle: {
          width: 5 // 设置线宽为5
        },
        showSymbol: false,
        itemStyle: {
          color: '#1A9CFF'
        },
        type: 'line',
        name: '日常养护方案\n性能衰变曲线'
      },
      {
        data: [100, 100, 100, 98, 90, 80, 80, 60, 55, 54, 51, 49, 48, 47, 46, 43, 40, 39, 38, 35, 30],
        lineStyle: {
          width: 5 // 设置线宽为5
        },
        showSymbol: false,
        itemStyle: {
          color: '#FFAB1A'
        },
        type: 'line',
        name: '日常养护+大修方\n案性能变化曲线'
      },
      {
        data: [100, 100, 100, 98, 90, 80, 80, 60, 55, 54, 51, 59, 58, 57, 56, 53, 50, 49, 48, 45, 40],
        lineStyle: {
          width: 5 // 设置线宽为5
        },
        showSymbol: false,
        type: 'line',
        itemStyle: {
          color: '#1AFFF7'
        },
        name: '全生命养护规划方\n案性能衰变曲线'
      }
    ]
  })
</script>
<style lang="scss" scoped>
  .plan-chart-container {
    height: 848px;
    margin: 17px 0 21px;
    border: 1px solid red;
    .chart-box {
      position: relative;
      .chart {
        position: relative;
        z-index: 10;
      }
      .chart-bottom-img {
        position: absolute;
        bottom: 22px;
      }
    }
  }
</style>
