<!-- 当前任务详情 -->
<template>
  <div class="currnt-task-detail-pop">
    <PopTitle @handle-close="handleClose">当前任务详情</PopTitle>
    <el-scrollbar style="height: 1200px">
      <div class="body-con">
        <RowItem title="任务名称:" text="花木片区日常巡检"></RowItem>
        <RowItem title="任务编码:" text="CJXX0009-RW-SZ-RCXJ-3D1F-2024-004"></RowItem>
        <RowItem title="项目名称:" text="花木项目-test"></RowItem>
        <RowItem title="专业类型:" text="市政"></RowItem>
        <RowItem title="巡检类型:" text="日常巡检"></RowItem>
        <RowItem title="封闭类型:" text="不封闭"></RowItem>
        <RowItem title="紧急程度:" text="一般"></RowItem>
        <RowItem title="任务开始时间:" text="2024-07-12 00:00:00"></RowItem>
        <RowItem title="任务结束时间:" text="2024-08-31 23:59:59"></RowItem>

        <PopTitle :is-show-close="false">关联巡检工单</PopTitle>
        <div v-for="(item, index) in planList" :key="index">
          <div class="card-title" @click="handleClick(index)">{{ index + 1 }}、{{ item.title }}</div>
          <RowItem title="工单状态:" :text="item.status"></RowItem>
          <RowItem title="起止时间:" :text="`${item.startTime}-${item.endTime}`"></RowItem>
          <RowItem title="累计路线覆盖率:" :text="item.process"></RowItem>
        </div>
      </div>
    </el-scrollbar>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'

  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  import { ElScrollbar } from 'element-plus'
  const planList = ref([
    {
      title: 'CJXX0009-RW-SZ-RCXJ-3D2F-2024-001-07-14-001',
      status: '已结束',
      startTime: '2024-07-14 14:00:00',
      endTime: '2024-07-14 16:00:00',
      process: '100%'
    },
    {
      title: 'CJXX0009-RW-SZ-RCXJ-3D2F-2024-001-07-14-002',
      status: '已结束',
      startTime: '2024-07-15 14:00:00',
      endTime: '2024-07-15 16:00:00',
      process: '100%'
    },
    {
      title: 'CJXX0009-RW-SZ-RCXJ-3D2F-2024-001-07-14-003',
      status: '已执行',
      startTime: '2024-07-16 14:00:00',
      endTime: '2024-07-16 16:00:00',
      process: '100%'
    }
  ])
  const handleClose = () => {}
  const handleClick = (index) => {
    let obj = {}
    if (index == 0) {
      obj = {
        name: '花木片区日常巡检',
        code: 'JH-SZ-RCXJ-20240714-002',
        majorType: '市政',
        inspectionType: '日常巡检',
        closeTime: '不封闭',
        jobType: '移动',
        urgency: '紧急',
        startTime: '2024-07-14 00:00:00-2024-07-14 23:59:59',
        endTime: '2024-07-14 14:01:23-2024-07-14 15:23:34',
        line: '花木片区路线001',
        car: '沪BTJ118',
        equip: '千寻驰观智能巡检设备',
        person: '田文渊',
        onePer: '30%',
        twoPer: '30%'
      }
    } else if (index == 1) {
      obj = {
        name: '花木片区日常巡检',
        code: 'JH-SZ-RCXJ-20240715-002',
        majorType: '市政',
        inspectionType: '日常巡检',
        closeTime: '不封闭',
        jobType: '移动',
        urgency: '紧急',
        startTime: '2024-07-15 00:00:00-2024-07-15 23:59:59',
        endTime: '2024-07-15 14:05:13-2024-07-15 15:43:45',
        line: '花木片区路线001',
        car: '沪BTJ118',
        equip: '千寻驰观智能巡检设备',
        person: '田文渊',
        onePer: '30%',
        twoPer: '30%'
      }
    } else if (index == 2) {
      obj = {
        name: '花木片区日常巡检',
        code: 'JH-SZ-RCXJ-20240716-001',
        majorType: '市政',
        inspectionType: '日常巡检',
        closeTime: '不封闭',
        jobType: '移动',
        urgency: '紧急',
        startTime: '2024-07-16 00:00:00-2024-07-16 23:59:59',
        endTime: '2024-07-15 14:08:22-2024-07-15 15:58:22',
        line: '花木片区路线001',
        car: '沪BTJ118',
        equip: '千寻驰观智能巡检设备',
        person: '田文渊',
        onePer: '40%',
        twoPer: '40%'
      }
    }

    removeDialog('PlanDetail')
    createPopWindow(
      'PlanDetailCopy',
      {
        left: '1400px',
        top: '200px',
        tag: 'PlanDetail',
        closeFunc: () => {}
      },
      obj
    )
  }
</script>

<style scoped lang="scss">
  .currnt-task-detail-pop {
    width: 600px;
    height: 1335.92px;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsBg.png') no-repeat center;
    background-size: 100% 100%;
    .body-con {
      padding: 0 37px;
      .card-title {
        width: 526px;

        // height: 50px;
        padding-left: 16px;
        font-family: 'Source Han Sans CN';
        font-size: 28px;
        font-style: normal;
        font-weight: bold;
        line-height: 50px;
        color: #3a9cff;
        text-align: left;
        text-transform: none;
        background: linear-gradient(90deg, rgb(49 192 255 / 51%) 0%, rgb(33 79 184 / 13%) 51%, rgb(49 192 255 / 39%) 100%);
        border: 1px solid #2a86ff;
        border-radius: 7px;
        opacity: 0.74;
      }
    }
  }
</style>
