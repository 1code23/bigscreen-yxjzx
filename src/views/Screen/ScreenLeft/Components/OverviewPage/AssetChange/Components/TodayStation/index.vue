<template>
  <div class="today-station-com">
    <CardTitle>今日作业情况</CardTitle>
    <ul mt-20>
      <li v-for="(item, index) in allTableData" :key="index">
        <!-- <TitleItem :data-item="item" :data-index="index" :tab-index="tabIndex" @click="handleClick(index)" /> -->
        <TitleItem :data-item="item" :data-index="index" :tab-index="tabIndex" />
      </li>
    </ul>
    <TableCon
      mt13
      :table-header="tableHeader"
      :table-data="tableData"
      height="470px"
      v-model:active-index="activeIndex"
      :is-active-row="true"
      @handle-click-row="handleClickRow" />
  </div>
</template>

<script setup lang="jsx">
  import moment from 'moment'
  import { useIntervalFn } from '@vueuse/core'

  import TitleItem from './titleItem.vue'
  import CardTitle from '@/components/cardTitle/index.vue'
  import TableCon from '@/components/TableCon/index.vue'

  import { useOverView, clearEquipmentPoint, resumeIntervalEquipment5000 } from '@/hooks/useOverView.js'
  // const { clearEquipmentPoint, resumeIntervalEquipment5000 } = useOverView()
  import lib from '@/utils/lib'
  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  const pauseTime = ref()
  const statusList = ref({
    zxz: {
      name: '执行中',
      color: '#00B9FF'
    },
    wpd: {
      name: '未派单',
      color: 'orange'
    },
    ypd: {
      name: '待执行',
      color: 'orange'
    },
    yqx: {
      name: '已取消',
      color: '#F56C6C'
    },
    ygq: {
      name: '已过期',
      color: 'red'
    },
    ywc: {
      name: '已完成',
      color: '#00FF88'
    },
    ygd: {
      name: '已完成',
      color: '#00FF88'
    }
  })
  const tableHeader = ref([
    {
      label: '路线名称',
      prop: 'inspectionRoadName'
      // width: '250px'
    },
    {
      label: '计划巡检里程',
      prop: 'length',
      render: (h, { row }) => {
        return <span>{row?.length ? +(row?.length / 1000).toFixed(2) + 'KM' : '--'}</span>
      }
    },
    {
      label: '工单状态',
      prop: 'status',
      // width: '250px',
      render: (h, { row }) => {
        return (
          <span style={`color:${statusList.value[row?.status]?.color || '#ccc'}`}>
            {statusList.value[row?.status]?.name || lib.utils.getNameByCode(row?.status, 'inspect_order_status')}
          </span>
        )
      }
    }
  ])
  const tableData = ref([])

  let tabIndex = ref(0)
  const allTableData = ref([])
  const activeIndex = ref(null) // 选中的第几条 索引+1
  const handleClick = (index) => {
    activeIndex.value = null
    removeDialog('PlanDetail') // 关闭弹框
    tabIndex.value = index
    tableData.value = allTableData.value[index].list
  }
  const handleClickRow = (item) => {
    // activeIndex.value = null
    removeDialog('PlanDetail') // 关闭弹框
    if (item.isSelect) {
      setTimeout(() => {
        inspectionPlanByDeviceCode(item.row)
      }, 500)
    }
  }
  // 获取工单详情
  const inspectionPlanByDeviceCode = (item) => {
    createPopWindow(
      'PlanDetail',
      {
        left: '50px',
        top: '200px',
        tag: 'PlanDetail',
        closeFunc: () => {
          // 弹框关闭
          activeIndex.value = null
          // lib.bmap.showLayerByTag(lib.enums.TagEnum.ProjectLine)

          clearEquipmentPoint()
          resumeIntervalEquipment5000()
        }
      },
      {
        type: '今日作业情况',
        item
      }
    )
  }
  // 今日作业列表
  // 巡检状态为待开始的进度固定为0%，已完成的进度固定为100%，进行中的默认1分钟增加2%，最大进度为99%。
  const getListApi = () => {
    const params = {
      // startTime: moment().format('YYYY-MM-DD 00:00:00'),
      // endTime: moment().format('YYYY-MM-DD 23:59:59')
      startTime: lib.store().screen.process.isRecall ? `${lib.store().screen.process.dateTime} 00:00:00` : moment().format('YYYY-MM-DD 00:00:00'),
      endTime: lib.store().screen.process.isRecall ? lib.store().screen.process.nowDateTime : moment().format('YYYY-MM-DD 23:59:59')
    }
    lib.api.overViewPageApi.getInspectionPlanStatistics(params).then((res) => {
      if (res.success) {
        
        allTableData.value = res.result
        // if(allTableData.value[0].list.length>0&&lib.store().screen.projectId==132){
        //   allTableData.value[0].list[0].todayInspMile = 87260
        //   // allTableData.value[0].list.forEach(item=>{
        //   //   if(item.id==3378||item.id==3373){
        //   //     item.todayInspMile = 87260
        //   //   }
        //   // })
        // }
        // if(allTableData.value[1].list.length>0&&lib.store().screen.projectId==132){
        //   allTableData.value[1].list[0].todayInspMile = 87260
        //   // allTableData.value[1].list.forEach(item=>{
        //   //   if(item.id==3378||item.id==3373){
        //   //     item.todayInspMile = 87260
        //   //   }
        //   // })
        // }
        const listOne = res.result[0].list // 巡检总量
        const listTwo = res.result[1].list // 已巡检总量
        // 实际开始时间 和当前时间>=49 分钟 就展示99%
        setProgress(res.result[0].list)
        setProgress(res.result[1].list)
        tableData.value = res.result[tabIndex.value].list
      }
    })
  }
  const setProgress = (arr) => {
    arr.forEach((item) => {
      if (lib.utils.getNameByCode(item?.status, 'jhb_jhzt') == '已完成') {
        item.progress = 100
      } else {
        if (item?.realStartDate) {
          // 存在实际开始时间
          let valueTime = Date.now() - item?.realStartDate // 当前时间减去实际开始时间
          if (valueTime >= 49 * 60 * 1000) {
            item.progress = 99
          } else {
            let num = Math.ceil(valueTime / (60 * 1000))
            item.progress = num * 2
          }
        }
      }
    })
  }
  watch(
    () => lib.store().screen.projectId,
    () => {
      pauseTime.value && pauseTime.value()
      const { pause } = useIntervalFn(
        () => {
          getListApi()
        },
        5000,
        { immediateCallback: true }
      )
      pauseTime.value = pause
    },
    {
      immediate: true
    }
  )
</script>

<style scoped lang="scss">
  .today-station-com {
    ul {
      display: flex;
      justify-content: space-between;
      height: 146px;
    }
  }
</style>
