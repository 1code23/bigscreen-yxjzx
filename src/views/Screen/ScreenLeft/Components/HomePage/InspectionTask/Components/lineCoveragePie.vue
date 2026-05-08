<template>
  <div class="line-coverage-pie-container">
    <MyChart ref="myChartInstance" width="932px" height="300px" :option="option"></MyChart>
  </div>
</template>
<script setup>
  import { ref } from 'vue'

  //   import * as echarts from 'echarts'
  import MyChart from '@/components/MyChart/index.vue'
  const data = [
    { value: 95, name: '已覆盖' },
    { value: 5, name: '未覆盖' }
  ]
  const option = ref({
    tooltip: {
      appendToBody: true,
      textStyle: {
        fontSize: 32
      }
    },
    graphic: [
      {
        type: 'group',
        left: '19%',
        top: '33%',
        width: 226,
        height: 226,
        children: [
          {
            type: 'text',
            left: '10%',
            style: {
              text: '线路',
              fontFamily: 'Alibaba PuHuiTi',
              fill: '#ffffff',
              fontSize: 36,
              fontWeight: 500
            }
          },
          {
            type: 'text',
            left: '0%',
            top: '25%',
            style: {
              text: '覆盖率',
              fontFamily: 'Alibaba PuHuiTi',
              fill: '#ffffff',
              fontSize: 36
            }
          }
        ]
      }
    ],
    legend: {
      orient: 'vertical',
      right: 55,
      top: '25%',
      icon: 'rect',
      itemGap: 44,
      textStyle: {
        rich: {
          a: {
            fontFamily: 'Alibaba PuHuiTi',
            fontSize: 32,
            color: '#FFFFFF'
          },
          b: {
            fontSize: 48,
            color: '#0075ff',
            fontWeight: 400
          },
          c: {
            fontSize: 48,
            color: '#ffae34'
          }
        }
      },
      itemWidth: 4,
      itemHeight: 33,
      formatter: function (name) {
        let total = 0
        let target
        for (let i = 0; i < data.length; i++) {
          total += data[i].value
          if (data[i].name === name) {
            target = data[i].value
          }
        }
        const percent = ((target / total) * 100).toFixed(0)
        if (name == '已覆盖') return `        {a|${name}}                                                  {b|${percent}%}`
        if (name == '未覆盖') return `        {a|${name}}                                                  {c|${percent}%}`
      }
    },
    series: [
      {
        name: '线路覆盖率',
        type: 'pie',
        center: ['25%', '50%'],
        radius: [120, 144],
        padAngle: 5,
        itemStyle: {
          borderRadius: '0%',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          borderWidth: 2
        },
        hoverAnimation: true,
        color: ['#0075FF', '#FFAE34'],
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
</script>
<style scoped lang="scss">
  .line-coverage-pie-container {
    display: flex;
    justify-content: space-around;
    width: 100%;
  }
</style>
