<template>
  <div class="fraction-of-coverage-pop">
    <div class="card card1">
      <div class="card-title">
        <div class="card-title-left">{{ name }}</div>
        <div class="card-title-right">
          <span>当月任务完成率：</span>
          <span class="progress">10%</span>
        </div>
      </div>
      <div class="card-bottom">
        <div class="card-bottom-left">
          <div class="title title1">
            花木片区
            <br />
            {{ title }}巡检
          </div>
          <div class="title title2">
            当前任务
            <br />
            路线覆盖率
          </div>
        </div>
        <div class="card-bottom-right">
          <ul class="card-bottom-legend">
            <li :style="`background-color: ${cardColor[index]};`" v-for="(item, index) in options.series" :key="index">
              {{ item.name }}
            </li>
          </ul>
          <MyChart ref="myChartRef" class="chart mt-10" width="520px" height="100px" :option="options"></MyChart>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { onMounted, reactive, ref } from 'vue'

  import MyChart from '@/components/MyChart/index.vue'
  defineProps({
    name: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    },
    cardColor: {
      type: Array,
      default: () => []
    },
    options: {
      type: Object,
      default: () => {}
    }
  })
  const emits = defineEmits(['handleClick'])
  const myChartRef = ref(null)
  onMounted(() => {
    const echValue = myChartRef.value.getInstance()
    echValue.on('click', (params) => {
      emits('handleClick', params)
    })
  })
</script>

<style scoped lang="scss">
  .fraction-of-coverage-pop {
    .card {
      width: 672px;
      height: 202px;
      margin: auto;
      margin-top: 7px;
      background: url('@/assets/MapPopupWindow/fractionBg.png');
      .card-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        .card-title-left {
          padding-left: 18px;
          font-family: PangMenZhengDao;
          font-size: 34px;
          font-style: normal;
          font-weight: 400;
          color: #ffffff;
          text-align: left;
          text-transform: none;
        }
        .card-title-right {
          padding-right: 27px;
          font-family: PangMenZhengDao;
          font-size: 25px;
          font-style: normal;
          font-weight: 400;
          color: #ffffff;
          text-align: left;
          text-transform: none;
          .progress {
            padding-left: 10px;
            font-size: 34px;
            color: #14ecfc;
          }
        }
      }
      .card-bottom {
        display: flex;
        justify-content: space-between;
        .card-bottom-left {
          width: 150px;
          .title {
            height: 50%;
            padding-left: 20px;
            font-family: PangMenZhengDao;
            font-size: 24px;
            font-style: normal;
            font-weight: 400;
            line-height: 24px;
            color: #9accff;
            text-align: left;
            text-transform: none;
            &.title1 {
              padding-top: 20px;
            }
          }
        }
        .card-bottom-right {
          padding-top: 25px;
          .card-bottom-legend {
            display: flex;
            justify-content: space-around;
            width: 95%;
            margin: auto;
            li {
              display: inline-block;
              padding: 0 5px;
              font-family: 'Source Han Sans CN';
              font-size: 24px;
              font-style: normal;
              font-weight: 400;
              color: #ffffff;
              text-align: left;
              text-transform: none;
              border-radius: 50px;
            }
          }
          .chart {
          }
        }
      }
    }
  }
</style>
