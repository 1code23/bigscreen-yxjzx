<!--
 * @Author: 吴雨阳 2051374@tongji.edu.cn
 * @Date: 2024-05-30 09:43:04
 * @LastEditors: qian
 * @LastEditTime: 2024-05-30 14:14:14
 * @FilePath: \yxjzx\src\views\Screen\ScreenLeft\Components\DiseasePage\DiseaseDistribution\Components\diseaseChart.vue
 * @Description:
 *
-->
<template>
  <div class="disease-chart-container">
    <MyChart ref="myChartInstance" width="900px" height="430px" :option="option"></MyChart>
  </div>
</template>
<script setup>
  import * as echarts from 'echarts'

  import MyChart from '@/components/MyChart/index.vue'
  const Y = [
    ['长柳路', '锦和路', '金松路', '芳甸路', '黑松路'],
    ['（北侧）长柳路-民生路', '（南侧）民生路-长柳路', '（北侧）迎春路-紫槐路', '（南侧）紫槐路-迎春路', '（北侧）紫槐路-芳甸路'],
    ['非机动车道', '车道1', '车道2', '车道3']
  ]
  const data = [
    [50, 40, 30, 20, 20],
    [50, 40, 30, 20, 20],
    [31, 34, 32, 20]
  ]
  const level = ref(0)
  const myChartInstance = ref(null)
  const option = reactive({
    grid: {
      left: '10.5%', // 确保 y 轴标签不会溢出
      top: 0,
      bottom: '40px',
      right: '20px'
    },
    xAxis: {
      type: 'value',
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: '#FFFFFF', // X轴标签颜色
        textStyle: {
          fontSize: 28
        },
        margin: 16
      },
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed',
          color: 'rgba(138,255,227,0.2)' // X轴网格线颜色
        }
      }
    },
    yAxis: {
      type: 'category',
      data: Y[level.value],
      axisLine: {
        show: true,
        lineStyle: {
          width: 2,
          color: '#fff'
        }
      },
      axisTick: {
        show: true,
        alignWithLabel: true
      },
      axisLabel: {
        color: '#FFFFFF', // Y轴标签颜色
        textStyle: {
          fontSize: 26
        },
        margin: 16
      }
    },
    series: [
      {
        type: 'bar',
        data: data[level.value],
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
            { offset: 0, color: '#00B2FF' },
            { offset: 1, color: 'rgba(0,176,231,0)' }
          ])
        },
        label: {
          show: false,
          position: 'right',
          color: '#FFFFFF' // 柱状图标签颜色
        }
      }
    ]
  })
  watch(
    () => myChartInstance.value,
    () => {
      myChartInstance.value?.getInstance().on('click', (params) => {
        level.value++
        level.value %= 3
        // todo 临时处理
        const contrast = {
          0: '10.5%',
          1: '30%',
          2: '16%'
        }
        option.grid.left = contrast[level.value]

        option.yAxis.data = Y[level.value]
        option.series[0].data = data[level.value]
        // console.log(option)
      })
    }
  )
</script>
<style lang="scss" scoped>
  .disease-chart-container {
    width: 100%;
    margin-top: 30px;
  }
</style>
