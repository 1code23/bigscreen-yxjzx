<template>
  <div class="top-con-overview-page">
    <ul>
      <li v-for="(item, index) in tabList" :key="index">
        <div class="title">
          <div class="name">{{ item.name }}</div>
          <div v-if="item.per" class="percent">{{ item.per }}</div>
        </div>
        <div class="content">
          <div class="left" :style="{ width: index === 0 ? '74px' : '80px' }">
            {{ item.left }}
          </div>
          <div class="right">
            <div style="display: flex">
              <div class="num1" :style="{ width: index === 0 ? '200px' : '160px' }">
                {{ item.num1 }}
              </div>
              <div class="unit">
                {{ item.unit1 }}
              </div>
            </div>
            <div>
              <div v-if="item.num3" w-full style="display: flex; justify-content: space-between">
                <div style="width: 100px" class="num2">
                  {{ item.num2 }}
                </div>
                <div class="unit">
                  {{ item.unit2 }}
                </div>
                <div class="unit">/</div>
                <div style="width: 30px" class="num2">
                  {{ item.num3 }}
                </div>
                <div class="unit">
                  {{ item.unit3 }}
                </div>
              </div>
              <div v-else w-full style="display: flex; justify-content: space-between">
                <div class="num2" :style="{ width: index === 0 ? '200px' : '160px' }">
                  {{ item.num2 }}
                </div>
                <div class="unit">
                  {{ item.unit2 }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  const tabList = ref([
    {
      name: '全年巡检里程',
      per: '60%',
      left: '已完成工单',
      num1: '129394',
      num2: '3547852',
      unit1: 'KM',
      unit2: 'KM'
    },
    {
      name: '全年巡检次数',
      per: '60%',
      left: '已完成工单',
      num1: '200',
      num2: '254',
      unit1: '次',
      unit2: '次'
    },
    {
      name: '本轮巡检任务',
      per: '80%',
      left: '已完成工单',
      num1: '45',
      num2: '50',
      unit1: '个路格',
      unit2: '个路格'
    },
    {
      name: '今日车巡工单',
      per: '20%',
      left: '已完成工单',
      num1: '5',
      num2: '25',
      unit1: '个路格',
      unit2: '个路格'
    },
    {
      name: '今日人巡工单',
      per: '20%',
      left: '已完成工单',
      num1: '10',
      num2: '15',
      unit1: '个路格',
      unit2: '个路格'
    }
  ])
</script>

<style scoped lang="scss">
  .top-con-overview-page {
    position: absolute;
    left: 50%;
    width: 1920px;
    margin-top: 20px;
    transform: translateX(-50%);
    ul {
      display: flex;
      justify-content: space-between;
      li {
        width: 370px;

        // height: 166px;
        // height: 170px;

        height: 180px;
        padding: 10px 24px;
        padding-top: 30px;
        background: url('@/assets/ScreenMiddle/OverviewPage/itemBg.png') no-repeat center;
        background-size: 100% 100%;

        // height: 180px;
        .title {
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 30px;
          .name {
            margin-right: 20px;
            font-family: 'Alibaba PuHuiTi';
            font-size: 32px;
            font-style: normal;
            font-weight: 400;
            color: #aeffff;
            text-align: center;
            text-transform: none;
            letter-spacing: 1px;
          }
          .percent {
            font-family: PangMenZhengDao;
            font-size: 34px;
            font-weight: 400;
            color: #3794ff;
          }
        }
        .content {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 80px;
          margin-top: 20px;
          .left {
            width: 80px;
            font-size: 22px;
            line-height: 36px;
            color: #ffffff;
            text-align: right;
          }
          .right {
            // padding-top: 8px;
            // margin: 0 10px;
            .num1,
            .num2 {
              width: 160px;
              padding-right: 10px;
              font-family: PangMenZhengDao;
              font-size: 38px;
              font-style: normal;
              font-weight: 400;
              line-height: 36px;
              color: #00d1ff;
              text-align: right;
              text-transform: none;
            }
          }
          .unit {
            padding-top: 1px;
            font-family: 'Alibaba PuHuiTi';
            font-size: 20px;
            font-style: normal;
            font-weight: bold;
            line-height: 26px;
            color: #ffffff;
            text-transform: none;
          }
        }
      }
    }
  }
</style>
