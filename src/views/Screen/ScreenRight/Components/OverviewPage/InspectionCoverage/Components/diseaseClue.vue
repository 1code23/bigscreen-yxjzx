<!-- 今日病害线索发现 -->
<template>
  <div class="disease-clue">
    <SwiperCom class-name="disease-clue-swiper" pagination-name="swiper-pagination-disease-clue">
      <div class="swiper-slide">
        <el-row class="swiper-slide-one">
          <el-col :span="11">
            <div class="header-top">
              <span class="title">智能检查</span>
              <span class="number blue">
                <ZnCountTo :start-val="0" :end-val="leftList.length" count-class="count-text" />
                <span class="unit">条</span>
              </span>
            </div>
            <el-scrollbar style="height: 320px">
              <div
                :class="`row ${item?.isNew ? 'animate__animated animate__backInLeft' : ''} ${activeId == item.id ? 'active' : ''}`"
                @click="handleClickLi(item, index)"
                v-for="(item, index) in leftList"
                :key="index">
                <DiseaseClue :class="item?.isNew ? 'twinkle' : ''" :item="item" />
              </div>
              <div v-show="!leftList.length" class="no-date">暂无数据</div>
            </el-scrollbar>
          </el-col>
          <el-col :span="2" style="text-align: center">
            <div class="line" />
          </el-col>
          <el-col :span="11">
            <div class="header-top">
              <span class="title">人工检查</span>
              <span class="number green">
                <span>
                  <ZnCountTo :start-val="0" :end-val="rightList.length" count-class="count-text" />
                </span>

                <span class="unit">条</span>
              </span>
            </div>
            <el-scrollbar style="height: 320px">
              <div
                :class="`row ${index == 0 ? 'animate__animated animate__backInLeft' : ''} ${activeId == item.id ? 'active' : ''}`"
                @click="handleClickLi(item, index)"
                v-for="(item, index) in rightList"
                :key="index">
                <DiseaseClue :class="item?.isNew ? 'twinkle' : ''" :item="item" />
              </div>

              <div v-show="!rightList.length" class="no-date">暂无数据</div>
            </el-scrollbar>
          </el-col>
        </el-row>
      </div>
      <div class="swiper-slide">
        <div class="top-box">
          <div class="tab-box">
            <div class="tab-item" v-for="(item, index) in allData" :key="index">
              <pieChart :data="item"></pieChart>
            </div>
          </div>
        </div>
      </div>
    </SwiperCom>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'
  import moment from 'moment'
  import { useIntervalFn } from '@vueuse/core'

  import DiseaseClue from './DiseaseClue/ulItem.vue'
  import pieChart from './pieChart.vue'
  import SwiperCom from './SwiperCom.vue'

  import { clearDiseaseList, setDiseaseList, useOverView } from '@/hooks/useOverView.js'
  // import { gcj02tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
  import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
  import lib from '@/utils/lib'
  import { removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  // const { setDiseaseList, clearDiseaseList } = useOverView()
  const props = defineProps({
    allData: {
      type: Array,
      default: () => []
    }
  })
  const tableListData = ref([])
  const pauseTime = ref()
  const resumeTime = ref()
  const activeId = ref(-1)

  const leftList = ref([]) // 智能巡检
  const rightList = ref([]) // 人工巡检 rgxj

  let controller = null
  const getListApi = () => {
    controller = new AbortController()
    const { signal } = controller
    const params = {
      params: {
        startTime: lib.store().screen.process.isRecall ? `${lib.store().screen.process.dateTime} 00:00:00` : moment().format('YYYY-MM-DD 00:00:00'),
        endTime: lib.store().screen.process.isRecall ? lib.store().screen.process.nowDateTime : moment().format('YYYY-MM-DD 23:59:59'),
        projectId: lib.store().screen.projectId
      }
    }
    lib.api.overViewPageApi
      .diseaseList(params, signal)
      .then((res) => {
        // 检查请求是否已被取消，如果已取消则不执行后续操作
        if (signal.aborted) {
          console.log('概览页病害请求已被取消，跳过撒点操作')
          return
        }
        
        // 检查当前页面状态，如果不在概览页则不执行后续操作
        if (lib.store().screen.activePage !== 'OverviewPage') {
          console.log('概览页病害请求返回时不在概览页，跳过撒点操作')
          // 清理 controller 引用（不 abort，因为请求已经完成）
          controller = null
          return
        }
        
        // 清理 controller 引用（不 abort，因为请求已经成功完成）
        controller = null
        clearDiseaseList() // 清除病害撒点
        
        if (res.success) {
          // 最后一条是新的 要将他放到前面
          // res.result.list[res.result.list.length - 1].isNew = true
          // tableListData.value = res.result.list.slice().reverse()
          tableListData.value = res.result.list
          if (tableListData.value.length) {
            tableListData.value[0].isNew = true
          }

          let a = tableListData.value.filter((item, index) => item.inspectionMethod !== 'rgxj') // 智能巡检
          let b = tableListData.value.filter((item, index) => item.inspectionMethod == 'rgxj') // 人工巡检

          // // 这一块是时间轴变更 要有飞入动画效果才置空的
          if (leftList.value.length != a.length) {
            leftList.value = []
          }
          if (rightList.value.length != b.length) {
            rightList.value = []
          }
          nextTick(() => {
            leftList.value = a // 智能巡检
            rightList.value = b // 人工巡检
          })
          // 在撒点前再次检查当前页面状态（双重保险）
          if (lib.store().screen.activePage === 'OverviewPage') {
            setDiseaseList(tableListData.value)
          } else {
            console.log('概览页组件: 当前不在概览页，跳过撒点操作')
          }
        }
      })
      .catch((error) => {
        // 如果是取消错误，静默处理
        if (error.name === 'AbortError' || error.message === '请求已被取消') {
          console.log('概览页病害请求已被取消')
          return
        }
        // 其他错误正常处理
        console.error('概览页病害请求失败:', error)
      })
  }
  const cancelDiseaseListApi = () => {
    if (!controller) return
    controller.abort()
    controller = null
  }

  // item 选择
  const handleClickLi = (item, index) => {
    if (item.id == activeId.value) {
      item.isSelected = false
      activeId.value = -1
      clearDiseaseList() // 清除病害撒点
      setDiseaseList(tableListData.value) // 病害撒点
      lib.bmap && lib.bmap.flyTo(121.56144104821945, 31.21726303378706, 16)
      // 继续
      resumeTime.value && resumeTime.value()
      return
    }
    // 暂停
    pauseTime.value && pauseTime.value()
    activeId.value = item.id
    // item.isSelected = true
    tableListData.value.map((itemCon, indexCon) => {
      itemCon.isSelected = itemCon.id == item.id
    })
    if (!item.coordinate) return
    const coordinate = JSON.parse(item.coordinate)
    const bd = gcj02tobd09(coordinate[0] * 1, coordinate[1] * 1)
    lib.bmap.flyTo(bd[0], bd[1], 30)
    clearDiseaseList() // 清除病害撒点
    setDiseaseList(tableListData.value) // 病害撒点
  }
  watch(
    () => lib.store().screen.projectId,
    (value) => {
      activeId.value = -1
      pauseTime.value && pauseTime.value()
      const { pause, resume } = useIntervalFn(
        () => {
          getListApi()
        },
        5000,
        { immediateCallback: true }
      )
      pauseTime.value = pause
      resumeTime.value = resume
    },
    {
      immediate: true
    }
  )
  // 监听页面切换，当切换到非概览页时，立即取消请求并清除撒点
  watch(
    () => lib.store().screen.activePage,
    (value) => {
      if (value !== 'OverviewPage') {
        pauseTime.value && pauseTime.value()
        cancelDiseaseListApi()
        clearDiseaseList() // 清除病害撒点
        removeDialog('DiseaseDetails')
        removeDialog('DiseasePop')
      }
    }
  )
  onUnmounted(() => {
    pauseTime.value && pauseTime.value()
    cancelDiseaseListApi()
    clearDiseaseList() // 清除病害撒点
    removeDialog('DiseaseDetails')
    removeDialog('DiseasePop')
  })
</script>
<style scoped lang="scss">
  /* 定义关键帧动画 */
  @keyframes changeBackground {
    0%,
    33% {
      background-image: url('@/assets/ScreenRight/OverviewPage/liBg.png');
    }
    66.01%,
    100% {
      background-image: url('@/assets/ScreenRight/OverviewPage/liBgActive.png');
    }
  }
  .disease-clue {
    .top-box {
      display: flex;
      flex-wrap: wrap;

      // height: 257px;
      padding: 0 22px;
      margin-top: 20px;
      margin-bottom: 20px;
      .tab-box {
        display: flex;
        .tab-item {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          font-family: 'Source Han Sans CN';
          font-size: 30px;
          font-weight: 400;
          color: #ffffff;
        }
        .title {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 397px;
          height: 58px;
          background: url('@/assets/ScreenRight/OverviewPage/tabBg.png') no-repeat;
          background-size: 100% 100%;
        }
      }
    }
    .swiper-slide {
      .swiper-slide-one {
        .header-top {
          display: flex;
          justify-content: space-between;
          width: 332px;
          height: 58px;
          padding: 0 30px;
          line-height: 58px;
          background: url('@/assets/ScreenRight/OverviewPage/rightHeader.png') no-repeat center;
          .title {
            font-family: 'Source Han Sans SC';
            font-size: 30px;
            font-style: normal;
            font-weight: 400;
            color: #ffffff;
            text-align: left;
            text-transform: none;
          }
          > .number {
            display: flex;
            width: auto;
            font-family: 'Source Han Sans SC';
            font-size: 24px;
            font-style: normal;
            font-weight: bold;
            text-align: left;
            text-transform: none;
            &.blue {
              color: #3edeff;
            }
            &.green {
              color: #3effad;
            }
            .unit {
              font-size: 16px;
            }
          }
        }
        .row {
          cursor: pointer;

          // .twinkle {
          //   background: url('@/assets/ScreenRight/OverviewPage/liBgActive.png') no-repeat center;
          //   background-size: 100% 100%;

          //   /* 定义动画 */
          //   animation: changeBackground 1s infinite;
          // }
          &.active {
            border: 1px solid #21f0ff;
          }
        }
        .line {
          display: inline-block;
          width: 1px;
          height: 352px;
          margin-top: 30px;
          background: #407c96;
          border-radius: 0;
        }
      }
    }
    .no-date {
      font-size: 24px;
      line-height: 300px;
      color: #ffffff;
      text-align: center;
    }
  }
</style>
