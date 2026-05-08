<!--
 * @Author: lugege 2307332659@qq.com
 * @Date: 2024-06-11 15:35:35
 * @LastEditors: yaozhen 2714399507@qq.com
 * @LastEditTime: 2024-07-29 16:15:59
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenRight\Components\DiseasePage\DiseaseStatus\index.vue
 * @Description:
 *
-->
<!-- 病害状态图 -->
<template>
  <div class="disease-status">
    <XJHeaderCard title="病害时间分布"></XJHeaderCard>
    <div class="top-card">
      <SelectListGroup :group-list-select="groupListSelect"></SelectListGroup>
      <img cursor-pointer v-if="isShow" @click="handleClick" src="@/assets/ScreenLeft/Components/DiseasePage/DiseaseClass/back.png" />
    </div>
    <!-- v-if="!isShow" @handle-click="handleClick"  -->
    <BarEcharts :selected-data="selectedData" @handle-status="handleStatus"></BarEcharts>
    <!-- <TableStatistics v-if="isShow" @handle-click="handleClick" :data-list="twoTabList"></TableStatistics> -->
  </div>
</template>

<script setup lang="tsx">
  import { computed, ref } from 'vue'
  import * as echarts from 'echarts'

  import BarEcharts from './Components/barEcharts.vue'
  import TableStatistics from './Components/tableStatistics.vue'
  import ProSelectTree from '@/components/ProSelectTree/index.vue'
  import SelectListGroup from '@/components/SelectListGroup/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'

  import staticData from './staticData.json'
  import { getDiseaseList } from '@/hooks/useDiseasePage.js'
  import lib from '@/utils/lib'
  const formData = reactive({
    assetTypeId: null,
    diseaseTypeId: null
  })
  const groupListSelect = ref([
    {
      type: 'SelecTree',
      valueSelectId: '',
      valueSelectName: '',
      width: '260px',
      isResult: false,
      render: () => {
        return (
          <ProSelectTree
            width="260px"
            placeholder="请选择资产类型"
            filterable
            v-model:id={formData.assetTypeId}
            isResult={false}
            initParam={{
              params: {
                markCommonlyUsed: true,
                professionType: 'sz'
              }
            }}
            request-api={lib.api.assetcApi.typeList}
            onChange={(value) => {
              formData.diseaseTypeId = null
            }}
          />
        )
      }
    },
    {
      type: 'SelectList',
      valueSelect: null,
      width: '210px',
      render: (h, { row }) => {
        const params = {
          professionType: 'sz',
          assetTypeId: formData.assetTypeId
        }
        return (
          <ProSelectTree
            filterable
            style="width:260px"
            placeholder="请选择病害类型"
            v-model:id={formData.diseaseTypeId}
            is-result={true}
            initParam={params}
            request-api={lib.api.inspectionPlanApi.diseaseTypeList}
          />
        )
      }
    },
    {
      type: 'SelectYear',
      valueSelect: new Date().getFullYear() + '',
      width: '180px'
    }
  ])

  const selectedData = ref({
    title: [],
    data: []
  })
  const isShow = ref(false) // 为true 是二级下探
  // 获取当前年份的最后一天
  const getYearEndDate = (year) => {
    return new Date(year, 11, 31).toISOString().substring(0, 10)
  }
  watch(
    () => [formData, groupListSelect.value],
    () => {
      timeDistribution()
      // 病害撒点
      getDiseaseLists()
      // if (isShow.value) {
      //   // 是二级需要调用二级接口
      //   timeDistributionExploration()
      // }
    },
    {
      deep: true
    }
  )
  let twoStatus = null // 下探状态
  const handleClick = (params) => {
    const objList = {
      已修复: 'ywx',
      未修复: 'wwx'
    }
    if (params) {
      twoStatus = objList[params.seriesName]
      // timeDistributionExploration()
    }
    isShow.value = !isShow.value
  }

  // 获取一级统计
  const timeDistribution = () => {
    const startDate = `${groupListSelect.value[2].valueSelect}-01-01 00:00:00`
    const endDate = `${getYearEndDate(groupListSelect.value[2].valueSelect)} 23:59:59`
    const params = {
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : [],
      startDate,
      endDate,
      professionType: 'sz',
      dataTypeList: ['ywx', 'wwx'],
      assetTypeId: formData.assetTypeId,
      diseaseTypeId: formData.diseaseTypeId
    }
    lib.api.bigScreenDiseaseApi.timeDistribution(params).then((res) => {
      if (res.success) {
        selectedData.value = res.result
      }
    })
  }
  // 二级 获取下探列表统计
  const twoTabList = ref([])
  const timeDistributionExploration = () => {
    const startDate = `${groupListSelect.value[2].valueSelect}-01-01 00:00:00`
    const endDate = `${getYearEndDate(groupListSelect.value[2].valueSelect)} 23:59:59`
    const params = {
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : [],
      startDate,
      endDate,
      professionType: 'sz',
      status: twoStatus,
      assetTypeId: formData.assetTypeId,
      diseaseTypeId: formData.diseaseTypeId
    }
    lib.api.bigScreenDiseaseApi.timeDistributionExploration(params).then((res) => {
      if (res.success) {
        twoTabList.value = res.result
      }
    })
  }
  // #region 病害撒点
  // 已维修 未维修 选择
  // const diseaseParams = ref({
  //   statusList: ['ywx', 'wwx', '-1']
  // })
  const statusList = ref(['ywx', 'wwx', '-1'])
  const handleStatus = (value: any) => {
    let arr = ['-1']
    for (let i in value) {
      if (i == '已修复') {
        if (value[i]) {
          arr.push('ywx')
        }
      } else if (i == '未修复') {
        if (value[i]) {
          arr.push('wwx')
        }
      }
    }
    statusList.value = arr
    getDiseaseLists()
  }
  // 获取病害撒点
  const getDiseaseLists = () => {
    const params = {
      assetTypeId: formData.assetTypeId,
      professionType: 'sz',
      diseaseTypeId: formData.diseaseTypeId,
      startDate: `${groupListSelect.value[2].valueSelect}-01-01 00:00:00`,
      endDate: `${getYearEndDate(groupListSelect.value[2].valueSelect)} 23:59:59`,
      statusList: ['ywx', 'wwx', '-1']
    }
    params.statusList = statusList.value
    // 病害撒点筛选
    getDiseaseList(params)
  }
  // #endregion 病害撒点
  onMounted(() => {
    timeDistribution()
  })
</script>

<style scoped lang="scss">
  .disease-status {
    height: 1050px;
    .top-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 38px;
      .left-card {
        width: 420.29px;
        height: 72px;
        font-family: 'Source Han Sans CN';
        font-size: 30px;
        font-style: normal;
        font-weight: 400;
        line-height: 72px;
        color: #ffffff;
        text-align: center;
        text-transform: none;
        background: url('@/assets/ScreenRight/DiseasePage/cardTop.png') no-repeat center;
      }
      .right-card {
        width: 407px;
        height: 60px;
        background: #093657;
        border: 2px solid #186797;
        border-radius: 10px;
      }
    }
  }
</style>
