<template>
  <div class="disease-state-center">
    <XJHeaderCard title="病害状态"></XJHeaderCard>
    <div class="disease-state-center-container">
      <div class="tab-item" v-for="(item, index) in tabList" :key="index">
        <div class="tab-item-icon" :class="'tab-item' + index"></div>
        <div class="tab-item-content">
          <div class="name">{{ item.name }}</div>
          <div class="value">
            <span>{{ item.value }}</span>
            <span>{{ item.unit }}</span>
          </div>
        </div>
      </div>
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

  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  const tabList = ref([
    {
      name: '今日巡检工单数',
      value: 4,
      unit: ''
    },
    {
      name: '已完成工单数',
      value: 2,
      unit: ''
    },
    {
      name: '正在执行工单数',
      value: 1,
      unit: ''
    },
    {
      name: '未完成工单数',
      value: 1,
      unit: ''
    },
    {
      name: '今日工单巡检里程',
      value: 40,
      unit: 'KM'
    },
    {
      name: '当前完成巡检里程',
      value: 20,
      unit: 'KM'
    },
    {
      name: '巡检中车辆',
      value: 2,
      unit: '辆'
    },
    {
      name: '巡检中人数',
      value: 5,
      unit: '人'
    }
  ])
</script>

<style scoped lang="scss">
  .disease-state-center {
    height: 800px;
    margin-top: 48px;
    .disease-state-center-container {
      display: flex;
      flex-wrap: wrap;
      place-content: space-between;
      width: 100%;
      height: 630px;
      margin-top: 48px;
      .tab-item {
        display: flex;
        width: 410px;
        height: 130px;
        .tab-item-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: space-around;
          height: 100%;
          margin-left: 22px;
          .name {
            height: 38px;
            font-family: 'Alibaba PuHuiTi';
            font-size: 32px;
            font-style: normal;
            font-weight: 400;
            line-height: 38px;
            color: #8ad5ff;
          }
          .value {
            height: 62px;
            font-family: YouSheBiaoTiHei;
            font-style: normal;
            font-weight: 400;
            line-height: 62px;
            color: #e0f4ff;
            letter-spacing: 2px;
            span {
              &:nth-child(1) {
                font-size: 48px;
              }
              &:nth-child(2) {
                font-size: 36px;
              }
            }
          }
        }
        .tab-item-icon {
          width: 130px;
          height: 130px;
        }
        .tab-item0 {
          background: url('@/assets/ScreenLeft/Components/HomePage/DiseaseState/icon0.png') no-repeat;
        }
        .tab-item1 {
          background: url('@/assets/ScreenLeft/Components/HomePage/DiseaseState/icon1.png') no-repeat;
        }
        .tab-item2 {
          background: url('@/assets/ScreenLeft/Components/HomePage/DiseaseState/icon2.png') no-repeat;
        }
        .tab-item3 {
          background: url('@/assets/ScreenLeft/Components/HomePage/DiseaseState/icon3.png') no-repeat;
        }
        .tab-item4 {
          background: url('@/assets/ScreenLeft/Components/HomePage/DiseaseState/icon4.png') no-repeat;
        }
        .tab-item5 {
          background: url('@/assets/ScreenLeft/Components/HomePage/DiseaseState/icon5.png') no-repeat;
        }
        .tab-item6 {
          background: url('@/assets/ScreenLeft/Components/HomePage/DiseaseState/icon6.png') no-repeat;
        }
        .tab-item7 {
          background: url('@/assets/ScreenLeft/Components/HomePage/DiseaseState/icon7.png') no-repeat;
        }
      }
    }
  }
</style>
