<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-05-20 17:25:35
 * @LastEditors: qian
 * @LastEditTime: 2024-07-26 11:02:38
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\DiseasePage\DiseaseDistribution\index.vue
 * @Description:
 *
-->
<!-- 病害空间分布 -->
<template>
  <div class="disease-distribution-screen-left">
    <XJHeaderCard title="病害空间分布">
      <template #right>
        <div class="display-flex">
          <!-- <SelectList :optionList="optionList" width="312px" v-model:value="selectValueOne"></SelectList> -->
        </div>
      </template>
    </XJHeaderCard>
    <div class="top-card" mt-37>
      <SelectListGroup ml20 :group-list-select="groupListSelect"></SelectListGroup>
      <img cursor-pointer v-if="nowLayer == 1" @click="nowLayer--" src="@/assets/ScreenLeft/Components/DiseasePage/DiseaseClass/back.png" />
      <img cursor-pointer v-if="nowLayer == 2" @click="nowLayer--" src="@/assets/ScreenLeft/Components/DiseasePage/DiseaseClass/back.png" />
    </div>
    <div class="chart">
      <BarChart v-if="!nowLayer" @handle-click="handleClick" :data-list="dataList"></BarChart>
      <OneChart v-if="nowLayer == 1" @handle-click="handleClick" :next-params-row="nextParamsRow" :data-list="dataListOne"></OneChart>
      <TwoChart v-if="nowLayer == 2" :data-list="dataListTwo"></TwoChart>
    </div>
  </div>
</template>

<script setup lang="tsx">
  import { computed, reactive, ref, watch } from 'vue'

  import BarChart from './Components/barChart.vue'
  import OneChart from './Components/oneChart.vue'
  import TwoChart from './Components/twoChart.vue'
  import ProSelectTree from '@/components/ProSelectTree/index.vue'
  import SelectList from '@/components/SelectList/index.vue'
  import SelectListGroup from '@/components/SelectListGroup/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  import MyChart from '@/components/MyChart/index.vue'

  import lib from '@/utils/lib'
  // #region 组合下拉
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
  // #endregion 组合下拉
  watch(
    () => groupListSelect.value,
    (value) => {
      spaceDistributionApi()
    },
    {
      deep: true
    }
  )
  watch(
    () => formData,
    (value) => {
      spaceDistributionApi()
    },
    {
      deep: true
    }
  )
  const nowLayer = ref(0)
  const nextParamsRow = ref(null)
  const dataList = ref([])
  const dataListOne = ref([])
  const dataListTwo = ref([])

  const structureId = ref(null)

  // 获取当前年份的最后一天
  const getYearEndDate = (year) => {
    return new Date(year, 11, 31).toISOString().substring(0, 10)
  }
  const spaceDistributionApi = () => {
    const startDate = `${groupListSelect.value[2].valueSelect}-01-01 00:00:00`
    const endDate = `${getYearEndDate(groupListSelect.value[2].valueSelect)} 23:59:59`
    const params = {
      explorationLevel: nowLayer.value + 1,

      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : [],
      professionType: 'sz',
      assetTypeId: formData.assetTypeId,
      startDate,
      endDate,
      diseaseTypeId: formData.diseaseTypeId,
      structureId: structureId.value
    }
    lib.api.bigScreenDiseaseApi.spaceDistribution(params).then((res) => {
      if (res.success) {
        if (nowLayer.value == 0) {
          dataList.value = res.result
        } else if (nowLayer.value == 1) {
          dataListOne.value = res.result
        } else if (nowLayer.value == 2) {
          dataListTwo.value = res.result
        }
      }
    })
  }
  const handleClick = (value, params = null) => {
    let item = null
    if (value == 1) {
      item = dataList.value.find((item) => item.name == params.name)
    } else if (value == 2) {
      item = dataListOne.value.find((item) => item.name == params.name)
    }

    if (item) {
      structureId.value = item.id
      spaceDistributionApi()
      nextTick(() => {
        nowLayer.value = value
      })
    }
  }
  onMounted(() => {
    spaceDistributionApi()
  })
</script>

<style scoped lang="scss">
  .disease-distribution-screen-left {
    .top-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .top-card-left-select {
        width: 668px;
        height: 60px;
        margin-left: 20px;
        background: #093657;
        border: 2px solid #186797;
        border-radius: 10px;
      }
      .top-card-right-refresh {
        cursor: pointer;
      }
    }
    .chart {
      width: 808px;
      margin-top: 54px;
      background: url('@/assets/ScreenLeft/Components/DiseasePage/DiseaseDistribution/echartsBg.png') no-repeat center;
      background-size: 100% 100%;
    }
  }
</style>
