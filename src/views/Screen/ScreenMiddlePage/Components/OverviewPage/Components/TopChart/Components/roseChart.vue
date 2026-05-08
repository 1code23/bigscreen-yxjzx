<template>
  <div class="rose-chart-container">
    <MyChart ref="myChartRef" class="chart" width="160px" height="165px" :option="options"></MyChart>
  </div>
</template>

<script setup>
  import { computed, onMounted, ref, watch } from 'vue'

  import MyChart from '@/components/MyChart/index.vue'
  const myChartRef = ref(null)
  const props = defineProps({
    data: {
      type: Object,
      default: () => {}
    }
  })
  // 定义好颜色 color
  const color = ['#50E1EC', '#2471FF', '#FFC227', '#30ECA6', '#FDFA4E', '#FF4848']
  const options = ref({
    color: color,
    tooltip: { trigger: 'item' },
    title: {
      text: '35%',
      subtext: '2000km²',
      x: '47%',
      y: '28%',
      textAlign: 'center',
      textStyle: {
        color: '#fff',
        fontSize: 33,
        fontWeight: 'bold'
      },
      subtextStyle: {
        color: '#74D9FF',
        fontSize: 23,
        fontWeight: '400'
      }
    },
    series: [
      {
        name: '',
        type: 'pie',
        radius: ['71%', '87%'],
        center: ['50%', '50%'],
        roseType: 'radius',
        clockwise: true,
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: false
          }
        },
        itemStyle: {
          shadowBlur: 1,
          shadowColor: 2,
          shadowOffsetX: 5,
          shadowOffsetY: 5
        },
        data: [21, 32]
      }
    ],
    grid: { top: '10%', left: '10%', right: '3%', bottom: '15%' },
    legend: {
      show: false
    }
  })
  watch(
    () => props.data,
    () => {
      options.value.series[0].data = props.data.data
      options.value.title.text = props.data.pro
      options.value.title.subtext = props.data.num
      options.value.color = props.data.color
    },
    { immediate: true, deep: true }
  )
</script>

<style scoped lang="scss">
  .rose-chart-container {
    width: 165px;
    height: 165px;
    background: url('@/assets/ScreenMiddle/OverviewPage/roseBg.png');
    background-size: 100% 100%;
  }
</style>
