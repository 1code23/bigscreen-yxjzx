<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-05-22 09:30:23
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-04-17 10:35:51
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\EvaluatePage\PavementBehavior\index.vue
 * @Description: 路面状况
 *
-->
<template>
  <div class="pavement-behavior">
    <!-- 路段技术状态评价总览 -->
    <AssessmentCriteria height="430px"></AssessmentCriteria>
    <XJHeaderCard title="路段技术状况评价">
      <template #right>
        <div class="display-flex">
          <SelectList :option-list="optionList" width="177px" v-model:value="selectValue" :clearable="false" />
        </div>
      </template>
    </XJHeaderCard>
    <PavementChart v-model:selected-data="selectedData" />
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  // import MaintenanceProposal from './Components/MaintenanceProposal.vue' // 路面专项维修建议
  import PavementChart from './Components/PavementChart.vue' // 图表
  import SelectList from '@/components/SelectList/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  import XJHeaderCon from '@/components/XJHeaderCon/index.vue'
  import AssessmentCriteria from '@/views/Screen/ScreenRight/Components/OverviewPage/AssessmentCriteria/index.vue' // 设施技术状态评价总览

  import staticData from './staticData.json'
  import { roadSectionSituation } from '@/hooks/useEvaluatePage.js'
  import lib from '@/utils/lib'
  const selectValue = ref('pci')
  const dataList = ref([])
  const optionList = ref([
    {
      label: 'PQI',
      value: 'pqi'
    },
    {
      label: 'PCI',
      value: 'pci'
    },
    {
      label: 'RQI',
      value: 'rqi'
    }
  ])
  const selectedData = ref([])
  watch(
    () => [selectValue.value, lib.store().screen.yearMonthValue, lib.store().screen.selectedRoadType],
    () => {
      roadSectionSituation(
        selectValue.value,
        (resList) => {
          selectedData.value = resList.map((item) => {
            return {
              id: item.id,
              name: item.structureResourceName,
              value: item[selectValue.value],
              selected: false
            }
          })
        },
        101
      )
    },
    {
      immediate: true
    }
  )
  // watchEffect(() => {
  //   const currKey = selectValue.value
  //   selectedData.value = staticData[currKey]
  // })
</script>

<style scoped lang="scss"></style>
