<template>
  <div class="pieChart-container">
    <MyChart ref="myChartRef" class="chartOne" width="400px" height="350px" :option="options"></MyChart>
  </div>
</template>

<script setup>
  import MyChart from '@/components/MyChart/index.vue'

  import img from '@/assets/ScreenRight/OverviewPage/pieBg.png'
  const props = defineProps({
    data: {
      type: Object,
      default: () => {}
    }
  })
  const myChartRef = ref(null)

  let color = ['#FFBB00', '#FF5700', '#6A3EFF', '#8025DA', '#25DAC3', '#CBCBCB', '#3E85FF']
  const options = ref({
    title: {
      text: props.data.chartName ?? '风险类\n型统计',
      x: 'center',
      y: '33%',
      textStyle: {
        color: '#fff',
        fontSize: 30,
        fontFamily: 'PangMenZhengDao'
      }
    },
    tooltip: {
      trigger: 'item'
    },
    color: color,
    legend: {
      show: true,
      // orient: 'vertical',
      // type: 'scroll',
      bottom: 0,
      // right: '2%',
      // top: '20%',
      itemWidth: 18,
      itemHeight: 16,
      itemGap: 15,
      textStyle: {
        color: '#B4E6FF',
        fontSize: 24
      }
    },
    grid: {
      // width: '50px',
      height: '240px',
      top: 0
      // left: '50%'
    },
    graphic: {
      elements: [
        {
          type: 'image',
          z: 3,
          style: {
            image: img,
            width: 204,
            height: 180
          },
          left: '22%',
          top: '15%'
        }
      ]
    },
    series: [
      {
        name: '',
        type: 'pie',
        clockWise: false,
        // radius: ['88%', '95%'],
        radius: ['60%', '65%'],
        center: ['50%', '40%'],
        hoverAnimation: false,
        itemStyle: {
          normal: {
            label: {
              show: false
            }
          }
        },
        data: []
      }
    ]
  })
  watch(
    () => props.data,
    () => {
      // 饼图数据
      let seriesData = props.data.chartData
      let data = []
      for (let i = 0; i < seriesData.length; i++) {
        data.push({
          value: seriesData[i].value,
          name: seriesData[i].title,
          itemStyle: {
            normal: {
              borderWidth: 5,
              borderColor: color[i]
            }
          }
        })
      }
      options.value.series[0].data = data
    },
    { immediate: true, deep: true }
  )
</script>

<style scoped lang="scss">
  .pieChart-container {
    // 344
    height: 400px;

    // border:1px solid red;
  }
</style>
