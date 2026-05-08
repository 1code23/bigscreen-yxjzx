<template>
  <div class="top-con-overview-page">
    <ul>
      <li v-for="(item, index) in tabList" :key="index">
        <div class="title">
          <div class="name">{{ item.name }}</div>
          <div v-if="item.per" class="percent">{{ item.per }}</div>
        </div>
        <div class="content">
          <div class="left">
            {{ item.left }}
          </div>
          <div class="right">
            <div style="display: flex">
              <div class="num1">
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
                <div style="width: 50px" class="num2">
                  {{ item.num3 }}
                </div>
                <div class="unit">
                  {{ item.unit3 }}
                </div>
              </div>
              <div v-else w-full style="display: flex; justify-content: space-between">
                <div class="num2">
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
      name: '经常性检查',
      left: '已完成频次',
      num1: '40',
      num2: '1',
      num3: '3',
      unit1: '次',
      unit2: '次',
      unit3: '天'
    },
    {
      name: '周期性检查',
      left: '已完成频次',
      num1: '5',
      num2: '1',
      num3: '1',
      unit1: '次',
      unit2: '次',
      unit3: '月'
    },
    {
      name: '病害数',
      left: '已完成跟踪中',
      num1: '1000',
      num2: '600',
      unit1: '',
      unit2: ''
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
        height: 166px;
        padding: 10px 24px;
        background: url('@/assets/ScreenMiddle/OverviewPage/itemBg.png') no-repeat center;
        background-size: cover;
        .title {
          display: flex;
          justify-content: center;
          align-items: center;
          line-height: 30px;
          .name {
            font-family: 'Alibaba PuHuiTi';
            font-size: 32px;
            font-style: normal;
            font-weight: 400;
            color: #aeffff;
            text-align: center;
            text-transform: none;
            letter-spacing: 1px;
            margin-right: 20px;
          }
          .percent {
            font-size: 34px;
            color: #3794ff;
            font-family: PangMenZhengDao;
            font-weight: 400;
          }
        }

        .content {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 80px;
          margin-top: 20px;
          .left {
            width: 74px;
            font-size: 24px;
            line-height: 36px;
            color: #ffffff;
            text-align: right;
          }
          .right {
            // padding-top: 8px;
            // margin: 0 10px;
            .num1,
            .num2 {
              width: 200px;
              font-family: PangMenZhengDao;
              font-size: 36px;
              font-style: normal;
              font-weight: 400;
              line-height: 36px;
              color: #00d1ff;
              text-align: right;
              text-transform: none;
              padding-right: 10px;
            }
          }

          .unit {
            color: #ffffff;
            font-size: 26px;
            line-height: 26px;
            font-weight: bold;
            font-style: normal;
            font-family: 'Alibaba PuHuiTi';
            text-transform: none;
            padding-top: 1px;
          }
        }
      }
    }
  }
</style>
