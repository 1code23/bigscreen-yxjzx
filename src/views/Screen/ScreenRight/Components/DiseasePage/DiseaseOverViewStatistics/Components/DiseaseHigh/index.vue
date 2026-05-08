<template>
  <div class="disease-high-right">
    <TitleBar>高风险病害跟踪</TitleBar>
    <topCon class="mb62" :disease-count="diseaseCount" @select-type="selectType" />
    <TableCon
      :is-show-index="false"
      :table-header="tableHeader"
      :table-data="tableData"
      v-model:active-index="activeIndex"
      :is-active-row="true"
      @handle-click-row="handleClickRow"
      marginbottom="25px"
      height="270px"></TableCon>
  </div>
</template>

<script setup lang="jsx">
  import { reactive, ref } from 'vue'
  import moment from 'moment'

  import TitleBar from '../TitleBar/index.vue'
  import topCon from './topCon.vue'
  import TableCon from '@/components/TableCon/index.vue'

  // import { gcj02tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
  import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
  import lib from '@/utils/lib'
  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  const activeIndex = ref(null) // 选中的第几条 索引+1
  const statusList = ref({
    zxz: {
      name: '进行中',
      color: '#00B9FF'
    },
    ysh: {
      name: '待开始',
      color: 'orange'
    },
    yaqjd: {
      name: '待开始',
      color: 'orange'
    },
    yjd: {
      name: '待开始',
      color: 'orange'
    },
    ywc: {
      name: '已完成',
      color: '#00FF88'
    }
  })
  const tableHeader = ref([
    {
      label: '路格',
      prop: 'structureResourceName'
    },
    {
      label: '资产类型',
      prop: 'assetType'
    },
    {
      label: '病害类型',
      prop: 'diseaseType'
    },
    {
      label: '处置状态',
      prop: 'status',
      render: (h, { row }) => {
        return <span style={row?.colorRgb ? `color:rgb(${row.colorRgb.join(',')})` : ''}>{lib.utils.getNameByCode(row.repairStatus, 'bhgd_wxzt') || '--'}</span>
      }
    },
    {
      label: '处置时效',
      prop: 'repairTimeStr'
    }
  ])
  const tableData = ref([])
  const handleClickRow = ({ row, isSelect }) => {
    const coordinate = JSON.parse(row.coordinate)
    const bd = gcj02tobd09(coordinate[0] * 1, coordinate[1] * 1)
    lib.bmap.flyTo(bd[0], bd[1], 30)
    removeDialog('DiseaseDetails')
    createPopWindow(
      'DiseaseDetails', // DiseaseDetailsNotSent 未派单 DiseaseDetailsSend 派单
      {
        tag: 'DiseaseDetails',
        left: '50px',
        top: '200px',
        zIndex: 99999,
        // appendParent: 'body' // 挂载到 body，避免被 ScreenMiddlePage 遮挡
      },
      row
    )
  }
  const diseaseCount = ref({})
  const paramsObjectType = ref('total')
  const pauseTime = ref(null)
  const resumeTime = ref(null)
  // 数量总数
  const diseaseCountApi = () => {
    const paramsObject = {
      startDate: `${lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[0]}-01 00:00:00`,
      endDate: moment(lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[1]).endOf('month').format('YYYY-MM-DD 23:59:59'),
      // diseaseTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeId,
      diseaseTypeids: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeids,
      assetTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.assetTypeId,
      assetStandardConfigId: lib.store().storeScreenDiseasePageStore.formDataTop.assetStandardConfigId, // 资产标准类型
      type: paramsObjectType.value,
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : []
    }
    lib.api.diseaseApi.diseaseCount(paramsObject).then((res) => {
      if (res.success) {
        diseaseCount.value = res.result
      }
    })
  }
  // 高风险列表
  const diseaseCountStatisticApi = () => {
    if (pauseTime.value) {
      clearInterval(pauseTime.value)
      pauseTime.value = null
    }
    getListApi()
    pauseTime.value = setInterval(() => {
      getListApi()
    }, 5000)
  }
  const getListApi = () => {
    const paramsObject = {
      startDate: `${lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[0]}-01 00:00:00`,
      endDate: moment(lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[1]).endOf('month').format('YYYY-MM-DD 23:59:59'),
      diseaseTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeId,
      assetTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.assetTypeId,
      assetStandardConfigId: lib.store().storeScreenDiseasePageStore.formDataTop.assetStandardConfigId,
      type: paramsObjectType.value,
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : []
    }
    lib.api.diseaseApi.diseaseCountStatistic(paramsObject).then((res) => {
      if (res.success) {
        tableData.value = res.result.dataList
      }
    })
  }
  // 选择筛选
  const selectType = (value) => {
    paramsObjectType.value = value
    diseaseCountApi() // 总量
    diseaseCountStatisticApi() // 列表
  }
  const arrParams = [() => lib.store().screen.projectId, () => lib.store().storeScreenDiseasePageStore.formDataTop]
  watch(
    arrParams,
    (value) => {
      diseaseCountApi() // 总量
      diseaseCountStatisticApi() // 列表
    },
    {
      immediate: true,
      deep: true
    }
  )
  onUnmounted(() => {
    if (pauseTime.value) {
      clearInterval(pauseTime.value)
      pauseTime.value = null
    }
  })
</script>

<style scoped lang="scss">
  .disease-high-right {
  }
</style>
