<template>
  <div class="inspection-coverage">
    <XJHeaderCard title="病害全过程跟踪"></XJHeaderCard>
    <div class="title-bg" mt-30>
      今日病害线索发现
      <span class="title-right">
        <span class="unit">
          <ZnCountTo :start-val="0" :end-val="total" count-class="count-text" />
        </span>
        条
      </span>
    </div>
    <!-- <div class="top-box">
      <div class="tab-box">
        <div class="tab-item" v-for="(item, index) in allData" :key="index">
          <pieChart :data="item"></pieChart>
        </div>
      </div>
    </div> -->
    <DiseaseClue :all-data="allData"></DiseaseClue>
    <CardTitle style="display: inline-block; vertical-align: middle">病害全流程</CardTitle>
    <Date-picker-range style="display: inline-block; vertical-align: bottom" v-model:date-time="dateTime" :clearable="false"></Date-picker-range>
    <!-- <DatePicker v-model="dateTime" :clearable="false" style="right: 0"></DatePicker> -->

    <AllProcess :date-time="dateTime"></AllProcess>
  </div>
</template>

<script setup lang="jsx">
  import moment from 'moment'
  import { useIntervalFn } from '@vueuse/core'

  import AllProcess from './Components/allProcess.vue'
  import DiseaseClue from './Components/diseaseClue.vue'
  import pieChart from './Components/pieChart.vue'
  import CardTitle from '@/components/CardTitle/index.vue'
  import DatePicker from '@/components/DatePicker/index.vue'
  import DatePickerRange from '@/components/DatePickerRange/index.vue'
  import TableCon from '@/components/TableCon/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'

  import lib from '@/utils/lib'
  const dateTime = ref([moment(new Date()).format('YYYY-MM-DD'), moment(new Date()).format('YYYY-MM-DD')])
  // const dateTimeOne = ref(null)
  const allData = reactive([
    {
      title: '已响应的数量',
      num: '18',
      chartName: '专业类型',
      // 响应状\n态统计
      chartData: [
        {
          title: '市政',
          value: 0
        },
        {
          title: '绿化',
          value: 0
        },
        {
          title: '环卫',
          value: 0
        },
        {
          title: '排水',
          value: 0
        }
      ]
    },
    {
      title: '高风险病害的总量',
      num: '19',
      chartName: '线索类型',
      // 风险类\n型统计
      chartData: [
        {
          title: '日常巡检',
          value: 0
        },
        {
          title: '定期巡检',
          value: 0
        },
        {
          title: '专项巡检',
          value: 0
        },
        {
          title: '应急巡检',
          value: 0
        }
      ]
    }
  ])

  const total = ref(0)
  const intervalTime = ref(null)

  // 今日病害统计接口
  const oriDiseaseTypeStatistics = () => {
    const params = {
      startDate: lib.store().screen.process.isRecall ? `${lib.store().screen.process.dateTime} 00:00:00` : moment().format('YYYY-MM-DD 00:00:00'),
      endDate: lib.store().screen.process.isRecall ? lib.store().screen.process.nowDateTime : moment().format('YYYY-MM-DD 23:59:59')
    }
    lib.api.overViewPageApi.oriDiseaseTypeStatistics(params).then((res) => {
      if (res.success) {
        total.value = res.result.total || 0
        allData[1].chartData = res.result?.inspectionTypeStatistics || []
        allData[0].chartData = res.result?.professionStatistics || []
        if (res.result?.professionStatistics?.length) {
          res.result.professionStatistics.forEach((item) => {
            item.name = lib.utils.getNameByCode(item.name, 'ysbh_zyfl')
          })
        }
      }
    })
  }

  watch(
    () => lib.store().screen.projectId,
    () => {
      oriDiseaseTypeStatistics
    },
    {
      immediate: true
    }
  )
  useIntervalFn(
    () => {
      oriDiseaseTypeStatistics()
    },
    5000,
    { immediateCallback: true }
  )
  // #region 时间轴相关
  // watch(() => lib.store().screen.process.nowDateTime && lib.store().screen.process.status, (value) => {
  //   if (value) {
  //     dateTime.value = [lib.store().screen.process.dateTime, lib.store().screen.process.dateTime]
  //   }
  // })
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
    height: 1100px;
    margin-top: 40px;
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
      justify-content: space-between;
      width: 501px;
      height: 63px;
      padding-left: 31px;
      font-family: 'Source Han Sans CN', 'Source Han Sans CN';
      font-size: 32px;
      font-style: normal;
      font-weight: bold;
      line-height: 69px;
      color: #ffffff;
      text-align: left;
      text-transform: none;
      background: url('@/assets/ScreenRight/OverviewPage/titleBg.png') no-repeat center;
      .title-right {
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
