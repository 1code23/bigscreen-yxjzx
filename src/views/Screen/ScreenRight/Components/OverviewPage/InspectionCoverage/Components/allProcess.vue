<!-- 病害全部流程 -->
<template>
  <div class="all-process">
    <div class="row row1">
      <div class="process-btn">
        <div class="name">病害线索</div>
        <div class="number-bottom">
          <span class="num">
            <span>
              <ZnCountTo :start-val="0" :end-val="allData.oriDiseaseCount" count-class="count-text" />
            </span>
          </span>
          <span class="unit">条</span>
        </div>
        <img class="next-img" src="@/assets/ScreenRight/OverviewPage/arrowsNext.png" />
      </div>
      <div class="process-btn" ml-39>
        <div class="name">智能研判</div>
        <div class="number-bottom">
          <span class="num">
            <span>
              <ZnCountTo :start-val="0" :end-val="allData.autoCheckCount" count-class="count-text" />
            </span>
          </span>
          <span class="unit">条</span>
        </div>
        <img class="next-img" src="@/assets/ScreenRight/OverviewPage/arrowsNext.png" />
        <img class="branch-img" src="@/assets/ScreenRight/OverviewPage/branchArrow.png" />
      </div>
      <div class="process-btn" ml-39>
        <div class="name">校核中</div>
        <div class="number-bottom">
          <span class="num">
            <span>
              <ZnCountTo :start-val="0" :end-val="allData.checkFalseCount" count-class="count-text" />
            </span>
          </span>
          <span class="unit">条</span>
        </div>
      </div>
    </div>
    <div class="row row2">
      <div class="process-btn" ml-375>
        <div class="name">已校核</div>
        <div class="number-bottom">
          <span class="num">
            <span>
              <ZnCountTo :start-val="0" :end-val="allData.checkTrueCount" count-class="count-text" />
            </span>
          </span>
          <span class="unit">条</span>
        </div>
        <img class="next-img" src="@/assets/ScreenRight/OverviewPage/arrowsNext.png" />
      </div>
      <div class="process-btn" ml-34>
        <div class="name">已派单</div>
        <div class="number-bottom">
          <span class="num">
            <span>
              <ZnCountTo :start-val="0" :end-val="allData.ypdCount" count-class="count-text" />
            </span>
          </span>
          <span class="unit">条</span>
        </div>
        <!-- <img class="next-img" src="@/assets/ScreenRight/OverviewPage/arrowsNext.png" /> -->
      </div>
      <!-- <div class="process-btn" ml-34>
        <div class="name">已修复</div>
        <div>
          <span class="num">{{ allData.ywcCount }}</span>
          <span class="unit">条</span>
        </div>
      </div> -->
    </div>
  </div>
</template>

<script setup>
  import moment from 'moment'
  import { useIntervalFn } from '@vueuse/core'

  import lib from '@/utils/lib'
  const props = defineProps({
    dateTime: {
      type: Array,
      default: () => []
    }
  })
  const allData = reactive({
    autoCheckCount: 0,
    checkFalseCount: 0,
    checkTrueCount: 0,
    oriDiseaseCount: 0,
    ypdCount: 0,
    ywcCount: 0
  })

  const getProcessList = () => {
    const params = {
      // startDate: moment(Date.now() - 7 * 1000 * 60 * 60 * 24).format('YYYY-MM-DD 00:00:00'),
      // endDate: moment().format('YYYY-MM-DD 23:59:59')
      startDate: lib.store().screen.process.isRecall ? `${lib.store().screen.process.dateTime} 00:00:00` : `${props.dateTime[0]} 00:00:00`,
      endDate: lib.store().screen.process.isRecall ? lib.store().screen.process.nowDateTime : `${props.dateTime[1]} 23:59:59`
    }
    lib.api.overViewPageApi.diseaseProcessStatistics(params).then((res) => {
      if (res.success) {
        for (let i in allData) {
          allData[i] = res.result[i] || 0
        }
      }
    })
  }
  watch(
    () => props.dateTime,
    () => {
      getProcessList()
    },
    {
      deep: true
    }
  )
  watch(
    () => lib.store().screen.projectId,
    () => {
      getProcessList
    },
    {
      immediate: true
    }
  )
  const pauseTime = ref(null)
  const resumeTime = ref(null)
  const { pause, resume } = useIntervalFn(
    () => {
      getProcessList()
    },
    5000,
    { immediateCallback: true }
  )
  pauseTime.value = pause
  resumeTime.value = resume
</script>

<style scoped lang="scss">
  .all-process {
    width: 100%;
    height: 400px;
    padding-top: 70px;
    margin: auto;
    background: url('@/assets/ScreenRight/OverviewPage/allProcessBg.png') no-repeat center;
    background-size: 100% 100%;

    // border:1px solid red;
    .row {
      padding-bottom: 46px;
      padding-left: 70px;
      .process-btn {
        position: relative;
        display: inline-block;
        width: 148px;
        height: 104px;
        padding: 10px;
        text-align: center;
        background: url('@/assets/ScreenRight/OverviewPage/allProcessBtn.png') no-repeat center;
        .next-img {
          position: absolute;
          top: 50%;
          right: -35px;
          transform: translateY(-50%);
        }
        .branch-img {
          position: absolute;
          top: 90%;
          right: 0;
          width: 50px;
        }
        .name {
          font-family: 'Source Han Sans CN';
          font-size: 29px;
          font-style: normal;
          font-weight: bold;
          color: #97edff;
          text-transform: none;
        }
        .number-bottom {
          display: flex;
          justify-content: center;
        }
        .num {
          font-family: 'Source Han Sans CN';
          font-size: 29px;
          font-style: normal;
          font-weight: bold;
          color: #00fff7;
          text-transform: none;
        }
        .unit {
          font-family: 'Source Han Sans CN';
          font-size: 24px;
          font-style: normal;
          font-weight: bold;
          color: #ffffff;
          text-transform: none;
        }
      }
    }
  }
</style>
