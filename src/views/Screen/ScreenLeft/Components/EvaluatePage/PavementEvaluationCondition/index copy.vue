<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-06-04 16:40:01
 * @LastEditors: lugege 2307332659@qq.com
 * @LastEditTime: 2024-06-11 18:04:16
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\EvaluatePage\PavementEvaluationCondition\index.vue
 * @Description:
 *
-->
<!-- 路面评价状况 -->
<template>
  <div class="pavement-evaluation-condition">
    <XJHeaderCard title="项目总体技术状况评价"></XJHeaderCard>
    <div class="pavement-evaluation-condition-container">
      <TabTop :item="tabList[0]"></TabTop>
      <TabTop :item="tabList[1]"></TabTop>
      <TabTop :item="tabList[2]"></TabTop>
      <TabBottom :item="tabList[3]"></TabBottom>
      <TabBottom :item="tabList[4]"></TabBottom>
      <TabBottom :item="tabList[5]"></TabBottom>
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

  import TabBottom from './Componenets/tabBottom.vue'
  import TabCenter from './Componenets/tabCenter.vue'
  import TabTop from './Componenets/tabTop.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  const tabList = ref([
    {
      iconName: 'tabIconTop1',
      name: ['路格总数', '路格总长'],
      value: [20, 75]
    },
    {
      iconName: 'tabIconTop2',
      name: ['沥青路总数', '沥青路总长'],
      value: [18, 50],
      title: '沥青路'
    },
    {
      iconName: 'tabIconTop3',
      name: ['水泥路总数', '水泥路总长'],
      value: [2, 25],
      title: '水泥路'
    },
    {
      iconName: 'tabIconBottom1',
      name: ['PQI'],
      value: [96.5],
      title: '路面技术状况指数'
    },
    {
      iconName: 'tabIconBottom2',
      name: ['PCI'],
      value: [96.3],
      title: '路面损坏状况指数'
    },
    {
      iconName: 'tabIconBottom3',
      name: ['RQI'],
      value: [4.8],
      title: '路面行驶质量指数'
    }
  ])
</script>

<style scoped lang="scss">
  .pavement-evaluation-condition {
    height: 900px;
    .pavement-evaluation-condition-container {
      display: flex;
      flex-wrap: wrap;
      place-content: space-between;
      width: 838px;
      height: 750px;
      margin-top: 37px;
    }
  }
</style>
