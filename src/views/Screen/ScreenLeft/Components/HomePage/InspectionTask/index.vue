<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-05-23 10:58:40
 * @LastEditors: fuyunzhi 2064721847@qq.com
 * @LastEditTime: 2024-05-23 16:50:12
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\HomePage\InspectionTask\index.vue
 * @Description:
 *
-->
<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-05-23 10:58:40
 * @LastEditors: fuyunzhi 2064721847@qq.com
 * @LastEditTime: 2024-05-23 15:01:28
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\HomePage\InspectionTask\index.vue
 * @Description:
 *
-->
<template>
  <div class="inspection-task-center">
    <XJHeaderCard title="本月巡检任务"></XJHeaderCard>
    <div class="select-group display-flex mt-55">
      <SelectList class="ml-140" :optionList="optionList1" width="230px" v-model:value="selectValue1"></SelectList>
      <SelectList class="ml-40" :optionList="optionList2" width="171px" v-model:value="selectValue2"></SelectList>
      <SelectList class="ml-40" :optionList="optionList3" width="171px" v-model:value="selectValue3"></SelectList>
    </div>
    <div class="task-num">
      <div class="name">任务数量</div>
      <div class="value">23</div>
    </div>
    <div class="chart-container">
      <LineCoveragePie></LineCoveragePie>
      <TaskResponsePie></TaskResponsePie>
    </div>
  </div>
</template>

<script>
  export default {
    name: ''
  }
</script>
<script setup>
  import { ref } from 'vue'

  import LineCoveragePie from './Components/lineCoveragePie.vue'
  import TaskResponsePie from './Components/taskResponsePie.vue'
  import SelectList from '@/components/SelectList/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  const optionList1 = ref([
    {
      label: '花木片区',
      value: 'all'
    }
  ])
  const optionList2 = ref([
    {
      label: '市政',
      value: 'all'
    }
  ])
  const optionList3 = ref([
    {
      label: '日常',
      value: 'all'
    }
  ])
</script>

<style scoped lang="scss">
  .inspection-task-center {
    .task-num {
      position: relative;
      width: 448px;
      height: 57px;
      margin-top: 36px;
      margin-left: 242px;
      background: url('@/assets/ScreenLeft/Components/HomePage/InspectionTask/taskBg.png') no-repeat;
      .name {
        position: absolute;
        left: 69px;
        height: 39px;
        font-family: 'Alibaba PuHuiTi';
        font-size: 36px;
        font-style: normal;
        font-weight: 400;
        line-height: 39px;
        color: #ffffff;
      }
      .value {
        position: absolute;
        right: 30px;
        height: 41px;
        font-family: PangMenZhengDao;
        font-size: 40px;
        font-style: normal;
        font-weight: 400;
        line-height: 41px;
        color: #ffffff;
        letter-spacing: 4px;
      }
    }
    .chart-container {
      display: flex;
      flex-wrap: wrap;
      align-content: space-around;
      width: 100%;
      height: 800px;
    }
  }
</style>
