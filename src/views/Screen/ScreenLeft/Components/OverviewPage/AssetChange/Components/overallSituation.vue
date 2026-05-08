<!-- 整体作业情况 -->
<template>
  <div class="overall-situation">
    <CardTitle>项目整体作业情况</CardTitle>
    <SelectDict
      style="position: absolute; right: 0; width: 200px; margin-top: -70px"
      :clearable="false"
      v-model:current-code="queryParams.professionType"
      dict-name="ip_type_group"
      place-text="专业类型"></SelectDict>
    <div class="card-con" mt-20>
      <div class="total-num">
        <div>累计巡检里程</div>
        <div class="num-box">
          <!-- <span class="num" v-if="lib.store().screen.projectId==132">1353</span>
          <span class="num" v-else>{{ totalValue || '--'}}</span> -->
          <span class="num">{{ totalValue || '--'}}</span>
          <span class="unit">KM</span>
        </div>
      </div>
      <div class="card-con-left">
        <ul>
          <li>
            <!-- 全年工单覆盖次数 -->
            项目总数
            <br />
            全覆盖次数
            <!-- <span class="unit" v-if="lib.store().screen.projectId==132">-</span>
            <span class="unit" v-else>{{ chartData[0]?.count }}</span> -->
            <span class="unit">{{ chartData[0]?.count }}</span>
            次
          </li>
          <li>
            <!-- 已完成覆盖次数 -->
            已完成
            <br />
            全覆盖次数
            <!-- <span class="unit" v-if="lib.store().screen.projectId==132">1</span>
            <span class="unit" v-else>{{ chartData[1]?.count }}</span> -->
            <span class="unit">{{ chartData[1]?.count }}</span>
            次
          </li>
        </ul>
      </div>
      <div class="card-con-right">
        <ThreePie :data="pieChartData" />
      </div>
    </div>
  </div>
</template>

<script setup>
  import moment from 'moment'
  import { useIntervalFn } from '@vueuse/core'

  import ThreePie from './threePie.vue'
  import CardTitle from '@/components/cardTitle/index.vue'
  import SelectListGroup from '@/components/SelectListGroup/index.vue'

  import { overViewPageApi } from '@/api/index.js'
  import lib from '@/utils/lib'
  const queryParams = ref({
    professionType: 'vehicle_inspect',
    projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : [],
    startDate: '',
    endDate: ''
  })

  const chartData = ref([
    { focusItem: '全年工单覆盖次数', count: 0 },
    { focusItem: '已完成覆盖次数', count: 0 }
  ])
  const pieChartData = ref([])
  const resultData = ref([])
  const tableData = ref([])
  const dataValue = ref({})
  const totalValue = ref('--') // 累计巡检里程

  const inspectionWorkStatistic = () => {
    overViewPageApi.inspectionWorkStatistic({...queryParams.value,inspectionType: queryParams.value.professionType}).then((res) => {
      if (res.success) {
        const { totalNumPeriod, finalNumPeriod } = res.result
        // chartData.value = [
        //   { focusItem: '全年工单覆盖次数', count: totalNumPeriod },
        //   { focusItem: '已完成覆盖次数', count: finalNumPeriod }
        // ]
        if (queryParams.value.startDate === '') {
          chartData.value[0].count = totalNumPeriod
        }
        chartData.value[1].count = finalNumPeriod
        pieChartData.value = []
        if (finalNumPeriod) {
          pieChartData.value.push({ focusItem: '已完成', count: finalNumPeriod })
        }
        if (totalNumPeriod - finalNumPeriod) {
          pieChartData.value.push({ focusItem: '未完成', count: totalNumPeriod - finalNumPeriod })
        }
      }
    })
  }
  // 累计巡检里程
  const fetchSumInspectionMileage = () => {
    const projectId = lib.store().screen.projectId
    if (!projectId) {
      totalValue.value = '--'
      return
    }
    overViewPageApi.sumInspectionMileageProject({ projectId,inspectionType: queryParams.value.professionType }).then((res) => {
      if (res.success) {
        const raw = +res.result?.effectiveLength || 0
        totalValue.value = raw > 0 ? (raw / 1000).toFixed(2) : raw
      }
    })
  }
  watch(
    () => [queryParams.value.professionType, lib.store().screen.projectId],
    (value) => {
      queryParams.value.projectIdList = lib.store().screen.projectId ? [lib.store().screen.projectId] : []
      inspectionWorkStatistic()
      fetchSumInspectionMileage()
    },
    {
      immediate: true,
      deep: true
    }
  )
  // 类型存起来 时间轴要用到
  watch(
    () => queryParams.value.professionType,
    (value) => {
      lib.store().screen.process.professionType = value
    },
    {
      immediate: true
    }
  )
  // #region 时间轴相关
  const pauseTime = ref(null)
  const resumeTime = ref(null)
  const intervalApi = () => {
    pauseTime.value && pauseTime.value()
    const { pause, resume } = useIntervalFn(
      () => {
        // queryParams.value.startDate = `${lib.store().screen.process.dateTime} 00:00:00`
        queryParams.value.startDate = `2024-01-01 00:00:00`
        queryParams.value.endDate = lib.store().screen.process.nowDateTime
        inspectionWorkStatistic()
      },
      5000,
      { immediateCallback: true }
    )
    pauseTime.value = pause
    resumeTime.value = resume
  }
  // 存在时间轴
  watch(
    () => lib.store().screen.process.isRecall,
    (value) => {
      if (value) {
        // 存在定时 继续 不存在创建
        resumeTime.value && resumeTime.value()
        !resumeTime.value && intervalApi()
      } else {
        // 不存在时间轴
        pauseTime.value && pauseTime.value()
      }
    }
  )
  // // 时间轴时间选择有值
  // watch(() => lib.store().screen.process.nowDateTime && lib.store().screen.process.status, (value) => {
  //  if (value) {
  //   // 存在定时 继续 不存在创建
  //   resumeTime.value && resumeTime.value()
  //   !resumeTime.value && intervalApi()
  //  } else {
  //   pauseTime.value && pauseTime.value()
  //  }
  // })
  // watchEffect(() => {
  //   if (!lib.store().screen.process.status && lib.store().screen.process.nowDateTime) { // 如果暂停先暂停 定时
  //     pauseTime.value && pauseTime.value()
  //   }
  // })
  // 时空回溯日期清空了 还原
  watch(
    () => lib.store().screen.process.dateTime,
    (value) => {
      if (!value) {
        pauseTime.value && pauseTime.value()
        queryParams.value.startDate = ''
        queryParams.value.endDate = ''
        inspectionWorkStatistic()
      }
    }
  )
  // #endregion 时间轴相关
</script>

<style scoped lang="scss">
  .overall-situation {
    position: relative;
    .groupList {
      position: absolute;
      top: 0;
      right: 10px;
    }
    .card-con {
      position: relative;
      display: flex;
      width: 826px;

      // height: 285px;
      height: 450px;
      background: url('@/assets/ScreenLeft/Components/OverviewPage/overallSituationBg.png') no-repeat center;
      .total-num {
        position: absolute;
        top: 30px;
        right: 100px;
        left: 130px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 28px;
        font-weight: bold;
        color: #ffffff;
        opacity: 0.95;
        > div:first-child {
          width: 50%;
          text-align: left;
        }
        .num-box {
          display: flex;
          gap: 6px;
          align-items: baseline;
          justify-content: flex-end;
          width: 50%;
        }
        .num {
          font-family: PangMenZhengDao;
          font-size: 36px;
          color: #00f6ff;
          text-shadow: 0 0 10px rgb(0 246 255 / 60%);
        }
        .unit {
          margin-left: 8px;
          font-size: 22px;
          color: #ffffff;
          opacity: 0.95;
        }
      }
      .card-con-left {
        ul {
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          height: 400px;
          padding: 20px 19px;
          margin-top: 20px;
          li {
            width: 453px;
            height: 103px;

            // margin-bottom: 66px;
            font-family: 'Source Han Sans CN', 'Source Han Sans CN';
            font-size: 28px;
            font-style: normal;
            font-weight: bold;
            line-height: 50px;
            color: #ffffff;
            text-align: center;
            text-transform: none;
            background: url('@/assets/ScreenLeft/Components/OverviewPage/liBg.png') no-repeat center;
            .unit {
              font-family: PangMenZhengDao;
              color: #00f6ff;
            }
          }
        }
      }
    }
  }
</style>
