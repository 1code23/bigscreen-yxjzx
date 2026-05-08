<!--
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-06-04 15:52:47
 * @LastEditors: wangmaofa 2399228184@qq.com
 * @LastEditTime: 2025-09-19 16:41:30
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenTop\index.vue
 * @Description:
 *
-->
<template>
  <div class="ScreenTop">
    <slot></slot>
    <div style="position: absolute; top: 32px; left: 67px">
      <!-- :defaultOneValue="true" -->
      <!-- :data-list="dataList"| -->
      <!-- :init-param="{params:{}}" -->
      <!-- :default-one-value="lib.store().screen.projectId===null" -->
      <ProSelect
        default-one-value
        style="width: 400px"
        :clearable="false"
        :is-result-list="false"
        placeholder="请选择项目"
        filterable
        :init-param="{ params: {} }"
        v-model:id="searchParam.projectId"
        v-model:name="searchParam.name"
        v-model:item="selectItem"
        :request-api="lib.api.projectManageApi.list"
        @change="handleChangeClick" />
    </div>
    <!-- <span class="title">城市基础设施智慧巡检</span> -->
    <span class="title">{{selectItem?.abbreviation || searchParam.name || '城市基础设施'}}智慧巡检</span>
    <!-- <span class="title">{{ searchParam.projectName ? searchParam.projectName : '花木项目' }}智慧巡检</span> -->
    <TopRight style="float: right"></TopRight>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'

  import TopRight from './TopRight.vue'
  import AIRobot from '@/components/AIRobot/index.vue'
  import lib from '@/utils/lib.ts'

  const selectItem = ref(null)
  const searchParam = ref({
    // 原指定选中项
    // projectId: lib.store().screen.projectId,
    // projectName: lib.store().screen.projectName
    // 默认选中第一条
    projectId: 132, // 当前默认花木片区项目
    projectName: '',
    // name: '闵行区巡养分离（测试）'
    name: '闵行道路'
    // projectId: 102, // 当前默认花木片区项目
    // projectName: '',
    // name: '花木片区项目'
  })
  // 统一的全局项目更新方法，避免冗余
  const updateProject = (projectId) => {
    lib.store().screen.setProject(projectId, searchParam.value.name)
    lib.store().screen.process.isRecall = false
    lib.store().screen.process.dateTime = null
    lib.store().screen.process.nowDateTime = null
    lib.store().screen.process.status = null
  }

  const handleChangeClick = (value) => {
    console.log('handleChangeClick-value:', value)
    updateProject(value)
  }
  watch(
    () => searchParam.value.projectId,
    (value) => {
      // 使用 name 作为项目名称传递
      lib.store().screen.setProject(value, searchParam.value.name)
      console.log('当前选中: projectId, projectName', lib.store().screen.projectId, lib.store().screen.projectName)
      // lib.store().screen.setProjectInfo(selectItem.value)
      // 切换视角
      // if (selectItem.value && selectItem.value.centerStore) {
      //   let arr = selectItem.value.centerStore.split(',')
      //   if (arr.length == 2) {
      //     lib.bmap && lib.bmap.flyTo(arr[0], arr[1], 16)
      //   }
      // }
    },
    {
      immediate: true
    }
  )

  watch(
    selectItem,
    (value) => {
      if (value) {
        lib.store().screen.setProjectInfo(value)
      }
    },
    {
      immediate: true,
      deep: true
    }
  )
</script>

<style lang="scss" scoped>
  .ScreenTop {
    position: absolute;
    top: 0;
    z-index: 999;
    width: $screen-width;
    height: $screen-top-height;
    background: url('@/assets/images/headerTop.png') no-repeat center;
    background-size: cover;
    .title {
      position: absolute;
      left: 50%;
      display: inline-block;
      padding-top: 30px;
      margin: auto;

      // margin-left: 50%;
      font-family: YouSheBiaoTiHei;
      font-size: 96px;
      font-style: normal;
      font-weight: 400;
      line-height: 56px;
      color: #ffffff;
      text-align: center;
      text-shadow: 0 0 18px #00d1ff;
      text-transform: none;
      transform: translateX(-50%);
    }
  }
  :deep(.select-list-com .el-select .el-select__wrapper) {
    padding-right: 20px;
    padding-left: 50px;
  }
  :deep(.el-icon-arrow-up::before) {
    color: #c4edff;
    content: '\e78f';
  }
</style>
