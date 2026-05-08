<template>
  <div class="disease-clue-container">
    <span v-if="leftList.length || rightList.length || wrjList.length">
      <TitleBox title="轻量化巡检" :count="leftList.length" color="#3EDEFF" />
      <Content class="mt-16" @click-item="handleClickItem" :list="leftList" :active-id="activeId"></Content>
      <TitleBox title="人工巡检" :count="rightList.length" color="#3EFEAD" class="mt-16" />
      <Content class="mt-16" @click-item="handleClickItem" :list="rightList" :active-id="activeId"></Content>
      <!-- 锐明数据 -->
      <!-- <TitleBox title="无人机巡检" :count="wrjList.length" color="#FF9933" class="mt-16" />
      <Content class="mt-16" @click-item="handleClickItem" :list="wrjList" :active-id="activeId"></Content> -->
    </span>
    <div v-else class="disease-clue-content-empty">
      <img src="@/assets/ScreenRight/OverviewPage/disease/noDataIcon.png" class="w30 h30 mr-16" />
      今日暂无巡检数据
    </div>
  </div>
</template>

<script setup lang="ts">
  import moment from 'moment'
  import { useIntervalFn } from '@vueuse/core'

  import Content from './Components/content.vue'
  import TitleBox from './Components/titleBox.vue'

  import { clearDiseaseList, setDiseaseList, useOverView } from '@/hooks/useOverView.js'
  // import { gcj02tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
  import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
  import lib from '@/utils/lib'
  import { removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'

  interface Props {
    dateTime: string[]
  }

  const props = withDefaults(defineProps<Props>(), {
    dateTime: () => []
  })

  const tableListData = ref([])
  const total = defineModel<number>('total')

  const activeId = ref(-1)
  const leftList = ref([]) // 智能巡检
  const rightList = ref([]) // 人工巡检 rgxj
  const wrjList = ref([]) // 无人机巡检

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
      .then((res:any) => {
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

          // let a = tableListData.value.filter((item, index) => item.inspectionMethod !== 'rgxj') // 智能巡检
          // let b = tableListData.value.filter((item, index) => item.inspectionMethod == 'rgxj') // 人工巡检
          let a = tableListData.value.filter((item, index) => item.diseaseSource == 'znjc'|| item.diseaseSource == 'znjc_fjdcd') // 智能巡检包括非机动车巡检
          let b = tableListData.value.filter((item, index) => item.diseaseSource == 'rgjc') // 人工巡检
          let c = tableListData.value.filter((item, index) => item.diseaseSource == 'wrj') // 无人机巡检

          // // 这一块是时间轴变更 要有飞入动画效果才置空的
          if (leftList.value.length != a.length) {
            leftList.value = []
          }
          if (rightList.value.length != b.length) {
            rightList.value = []
          }
          if (wrjList.value.length != c.length) {
            wrjList.value = []
          }
          nextTick(() => {
            leftList.value = a // 智能巡检
            rightList.value = b // 人工巡检
            wrjList.value = c // 无人机巡检
          })
          // 在撒点前再次检查当前页面状态（双重保险）
          if (lib.store().screen.activePage === 'OverviewPage') {
            setDiseaseList(tableListData.value)
          } else {
            console.log('概览页组件: 当前不在概览页，跳过撒点操作')
          }
          total.value = res.result.total || 0
        } else {
          leftList.value = []
          rightList.value = []
          wrjList.value = []
          total.value = 0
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

  const handleClickItem = (item) => {
    if (item.id == activeId.value) {
      item.isSelected = false
      activeId.value = -1
      clearDiseaseList() // 清除病害撒点
      setDiseaseList(tableListData.value) // 病害撒点
      lib.bmap && lib.bmap.flyTo(121.56144104821945, 31.21726303378706, 16)
      // 继续
      resume()
      return
    }
    // 暂停
    pause()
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

  const { pause, resume } = useIntervalFn(
    () => {
      getListApi()
    },
    30000,
    { immediateCallback: true, immediate: true }
  )

  watch(
    () => lib.store().screen.projectId,
    (value) => {
      activeId.value = -1
      if (resume) {
        resume()
      }
    },
    {
      immediate: true
    }
  )
  watch(
    () => lib.store().screen.process.isRecall,
    (val) => {
      if (val) {
        pause()
      } else {
        resume()
      }
    }
  )

  watch(
    () => lib.store().screen.process.nowDateTime,
    () => {
      getListApi()
    }
  )
  // 监听页面切换，当切换到非概览页时，立即取消请求并清除撒点
  watch(
    () => lib.store().screen.activePage,
    (value) => {
      if (value !== 'OverviewPage') {
        pause()
        cancelDiseaseListApi()
        clearDiseaseList() // 清除病害撒点
        removeDialog('DiseaseDetails')
        removeDialog('DiseasePop')
      }
    }
  )
  onUnmounted(() => {
    pause()
    cancelDiseaseListApi()
    clearDiseaseList() // 清除病害撒点
    removeDialog('DiseaseDetails')
    removeDialog('DiseasePop')
  })
</script>

<style scoped lang="scss">
  .disease-clue-container {
    width: 820px;
    height: 500px;
    .disease-clue-content-empty {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 500px;
      margin-top: 20px;
      font-size: 26px;

      // line-height: 160px;
      line-height: 80px;
      color: #ffffff;
      text-align: center;
      background: url('@/assets/ScreenRight/OverviewPage/disease/noData.png');
      background-size: cover;
    }
  }
</style>
