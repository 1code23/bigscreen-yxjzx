<template>
  <div class="inspection-coverage">
    <XJHeaderCard title="病害全过程跟踪"></XJHeaderCard>
    <div class="title-bg" mt-20>
      今日病害线索发现
      <span class="title-right">
        <span class="unit">
          <ZnCountTo :start-val="0" :end-val="total" count-class="count-text" />
        </span>
        条
      </span>
    </div>

    <DiseaseClue :all-data="allData" :date-time="dateTime" class="mt-24" v-model:total="total"></DiseaseClue>
    <CardTitle style="display: inline-block; vertical-align: middle" class="mt-16">病害全流程</CardTitle>
    <Date-picker-range style="display: inline-block; vertical-align: bottom" v-model:date-time="dateTime" :clearable="false"></Date-picker-range>

    <AllProcess :date-time="dateTime"></AllProcess>
  </div>
</template>

<script setup lang="jsx">
  import moment from 'moment'
  import { useIntervalFn } from '@vueuse/core'

  import AllProcess from './Components/AllProcess/index.vue'
  import DiseaseClue from './Components/DiseaseClue/index.vue'
  import CardTitle from '@/components/CardTitle/index.vue'
  import DatePicker from '@/components/DatePicker/index.vue'
  import DatePickerRange from '@/components/DatePickerRange/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'

  import lib from '@/utils/lib'
  const dateTime = ref([moment(new Date()).format('YYYY-MM-DD'), moment(new Date()).format('YYYY-MM-DD')])
  const total = ref(0)

  watch(
    () => lib.store().screen.process.dateTime,
    (value) => {
      if (!value) {
        // 清空了回溯时间
        dateTime.value = [moment(new Date()).format('YYYY-MM-DD'), moment(new Date()).format('YYYY-MM-DD')]
      } else {
        dateTime.value = [lib.store().screen.process.dateTime, lib.store().screen.process.dateTime]
      }
    }
  )
  // #endregion 时间轴相关
</script>

<style scoped lang="scss">
  .inspection-coverage {
    position: relative;

    // height: 1200px;
    height: 2008px;

    // margin-top: 40px;
    .chartOne {
      background: rgb(50 169 255 / 7%);
      border: 2px solid;
      border-radius: 3px;
      border-image: linear-gradient(90deg, rgb(0 194 255 / 80%), rgb(0 194 255 / 100%), rgb(0 194 255 / 80%)) 2 2;
      &.active {
        background: rgb(50 169 255 / 25%);
      }
    }
    .title-bg {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 501px;
      height: 63px;
      padding-left: 31px;
      font-family: 'Source Han Sans CN';
      font-size: 32px;
      font-style: normal;
      font-weight: bold;
      line-height: 69px;
      color: #ffffff;
      text-align: left;
      text-transform: none;
      background: url('@/assets/ScreenRight/OverviewPage/titleBg.png') no-repeat center;
      .title-right {
        /* 防止右侧数字和“条”在数字变大时换行 */
        display: inline-flex;
        align-items: center;
        white-space: nowrap;
        .unit {
          display: inline-block;
          font-family: PangMenZhengDao;
          font-size: 50px;
          font-style: normal;
          font-weight: 400;
          color: #21f0ff;
          text-align: left;
          text-transform: none;
          vertical-align: middle;
        }
      }
    }
  }
</style>
