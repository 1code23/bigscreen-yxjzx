<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-05-22 09:30:23
 * @LastEditors: yaozhen 2714399507@qq.com
 * @LastEditTime: 2024-08-01 16:45:11
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\EvaluatePage\PavementBehavior\index.vue
 * @Description: 路面状况
 *
-->
<template>
  <div class="pavement-behavior">
    <XJHeaderCard title="路段技术状况评价">
      <template #right>
        <div class="display-flex">
          <SelectList :option-list="optionList" width="177px" v-model:value="selectValue" :clearable="false" />
        </div>
      </template>
    </XJHeaderCard>
    <PavementChart :selected-data="selectedData" />
    <XJHeaderCard title="路面专项维修建议" />
    <MaintenanceProposal />
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  import MaintenanceProposal from './Components/MaintenanceProposal.vue' // 路面专项维修建议
  import PavementChart from './Components/PavementChart.vue' // 图表
  import SelectList from '@/components/SelectList/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  import XJHeaderCon from '@/components/XJHeaderCon/index.vue'

  import staticData from './staticData.json'
  import { roadSectionSituation } from '@/hooks/useEvaluatePage.js'
  import lib from '@/utils/lib'
  const selectValue = ref('pqi')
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
    () => [selectValue.value, lib.store().screen.projectId, lib.store().screen.yearMonthValue],
    (value) => {
      roadSectionSituation(selectValue.value, (resList) => {
        selectedData.value = resList.map((item) => {
          return {
            name: item.structureResourceName,
            value: item[selectValue.value]
          }
        })
      })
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
