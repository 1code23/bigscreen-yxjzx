<template>
  <div class="two-chart-disease-distribution">
    <MyChart width="805px" height="600px" :option="options"></MyChart>
  </div>
</template>

<script setup>
  import { computed, reactive, ref } from 'vue'

  import MyChart from '@/components/MyChart/index.vue'
  const props = defineProps({
    dataList: {
      type: Array,
      default: () => []
    }
  })
  const options = computed(() => {
    return {
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        textStyle: {
          color: '#fff',
          fontSize: 18
        }
      },

      grid: {
        // width: '80%',
        // left: '14%'
        width: '55%',
        right: 60
      },
      xAxis: {
        type: 'value',
        splitLine: {
          show: true, // 确保分割线显示
          lineStyle: {
            color: '#fff', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
            width: 1, // 分割线的宽度
            type: 'dashed' // 分割线的类型，默认为实线
          }
        },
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
          fontSize: 28,
          interval: 0,
          margin: 16
        }
      },
      yAxis: {
        type: 'category',
        // data: ['车道1', '车道2', '车道3', '非机动车道'],
        data: props.dataList.map((item) => {
          return item.name
        }),

        // splitLine: {
        //   show: true, // 确保分割线显示
        //   lineStyle: {
        //     color: '#fff', // 将颜色设置为绿色（可以替换为你需要的任何颜色）
        //     width: 1, // 分割线的宽度
        //     type: 'dashed' // 分割线的类型，默认为实线
        //   }
        // },
        axisLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
            color: '#0C4154'
          }
        },
        axisLabel: {
          color: '#fff',
          fontSize: 28,
          interval: 0,
          margin: 13,
          // rotate: 45 // 旋转角度，根据需要调整
          formatter: function (value) {
            if (value.length > 10) {
              return value.substring(0, 10) + '...'
            }
            return value
          }
        }
      },
      series: [
        {
          // data: [2, 2, 3, 7],
          data: props.dataList.map((item) => {
            return item.count
          }),
          barWidth: '24px',
          itemStyle: {
            borderRadius: [0, 20, 20, 0], // （顺时针左上，右上，右下，左下）
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                {
                  offset: 0,
                  color: '#0d60ce75' // 0% 处的颜色
                },
                {
                  offset: 1,
                  color: '#31DCFF' // 100% 处的颜色
                }
              ]
            }
          },
          type: 'bar',
          name: '已修复病害数'
        }
      ]
    }
  })
</script>

<style scoped lang="scss"></style>
