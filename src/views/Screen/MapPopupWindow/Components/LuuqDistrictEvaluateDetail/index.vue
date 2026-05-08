<template>
  <div class="luuq-district-evaluate-detail-pop">
    <PopTitle>路格评价状况详情</PopTitle>
    <div class="body-con">
      <RowItem title="路格名称:" text="延安高架（xxx-xxx）"></RowItem>
      <RowItem title="所属道路:" text="延安路高架"></RowItem>
      <RowItem title="PQI:" text="95.1"></RowItem>
      <RowItem title="PQI评级:" text="A"></RowItem>
      <RowItem title="PCI:" text="93.1"></RowItem>
      <RowItem title="PCI评级:" text="A"></RowItem>
      <RowItem title="RQI:" text="92.1"></RowItem>
      <RowItem title="RQI评级:" text="A"></RowItem>
      <SelectList style="float: right" mt-5 :optionList="optionList" width="165px" v-model:value="selectValueOne"></SelectList>
      <MyChart mt-35 ref="myChartRef" class="chart" width="520px" height="320px" :option="options"></MyChart>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import * as echarts from 'echarts'

  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'
  import SelectList from '@/components/SelectList/selectList.vue'
  import MyChart from '@/components/MyChart/index.vue'
  const selectValueOne = ref(null)
  const optionList = ref([
    {
      label: 'PCI',
      value: 'PCI'
    },
    {
      label: 'PQI',
      value: 'PQI'
    },
    {
      label: 'RQI',
      value: 'RQI'
    }
  ])

  const options = ref({
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      textStyle: {
        color: '#fff',
        fontSize: 20
      }
    },
    grid: {
      bottom: '0',
      width: '100%',
      left: '0',
      containLabel: true
    },
    xAxis: [
      {
        type: 'category',
        boundaryGap: true,
        axisLine: {
          show: true,
          lineStyle: {
            color: '#0486CD'
          }
        },
        axisLabel: {
          textStyle: {
            color: '#FFFFFF',
            margin: 15,
            fontSize: 28
          }
        },
        axisTick: {
          show: false
        },
        data: ['2021.03', '2022.03', '2023.03', '2024.03']
      }
    ],
    yAxis: [
      {
        type: 'value',
        min: 'dataMin',
        max: 100,
        splitLine: {
          show: true,
          lineStyle: {
            color: '#0a3256'
          }
        },
        axisLine: {
          show: false
        },
        axisLabel: {
          margin: 20,
          textStyle: {
            color: '#d1e6eb',
            fontSize: 26
          }
        },
        axisTick: {
          show: false
        }
      }
    ],
    series: [
      {
        name: '路面状况',
        type: 'line',
        showAllSymbol: true,
        symbol: 'emptyCircle',
        symbolSize: 10,
        lineStyle: {
          normal: {
            color: '#1AFFF7' // 线条颜色
          }
        },
        label: {
          show: true,
          position: 'top',
          textStyle: {
            color: '#fff',
            fontSize: 24
          }
        },
        itemStyle: {
          normal: {
            color: '#1AFFF7'
          }
        },
        tooltip: {
          show: true
        },
        areaStyle: {
          normal: {
            // 线性渐变，前4个参数分别是x0,y0,x2,y2(范围0~1);相当于图形包围盒中的百分比。如果最后一个参数是‘true’，则该四个值是绝对像素位置。
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [
                {
                  offset: 0,
                  color: 'rgba(26,255,247,0.38)'
                },
                {
                  offset: 1,
                  color: 'rgba(0,0,0, 0)'
                }
              ],
              false
            ),
            shadowColor: 'rgba(53,142,215, 0.9)',
            shadowBlur: 20 // shadowBlur设图形阴影的模糊大小。配合shadowColor,shadowOffsetX/Y, 设置图形的阴影效果。
          }
        },
        data: [95.5, 95.7, 97.5, 98]
      }
    ]
  })
</script>

<style scoped lang="scss">
  .luuq-district-evaluate-detail-pop {
    width: 600px;
    height: 950.77px;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsBg.png') no-repeat center;
    background-size: 100% 100%;
    .body-con {
      padding: 0 37px;
    }
  }
</style>
