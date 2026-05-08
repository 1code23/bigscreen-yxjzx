<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-06-04 16:40:01
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-04-21 16:19:18
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\EvaluatePage\PavementEvaluationCondition\index.vue
 * @Description: 项目总体技术状况评价
 *
-->
<template>
  <div class="pavement-evaluation-condition">
    <XJHeaderCard title="项目总体技术状况评价"></XJHeaderCard>
    <div class="top-box">
      <div class="top-box-left">
        <img src="@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/icon1.png" alt="" />
        <div class="row">
          <span class="title">路格总数</span>
          <span class="num">{{ resultValue?.structureResourceLevel4Count }}</span>
        </div>
        <div class="line"></div>
        <div class="row">
          <span class="title">
            巡检里程
            <br />
            (KM)
          </span>
          <span class="num">{{ resultValue?.mileageValueSum }}</span>
        </div>
      </div>
      <div class="top-box-arrow">
        <img src="@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/right-arrow.png" v-for="(item, index) in 2" :key="index" />
      </div>
      <div class="top-box-right">
        <div v-for="(item, index) in topList" :key="index" class="right-item">
          <img :src="getAssetsFile(`ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/icon${index + 2}.png`)" />
          <div class="text-box">
            <span class="name">{{ item.name }}</span>
            <span class="num">{{ item.num }}</span>
          </div>
          <div class="line"></div>
          <div class="text-box">
            <span class="name">{{ item.subName }}</span>
            <span class="num">{{ item.subNum }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="bottom-box">
      <div class="bottom-item" v-for="(item, index) in bottomList" :key="index">
        <div class="title-box">
          <img :src="getAssetsFile(`ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/${item.code}_new.png`)" />
          <span class="name">{{ item.name }}</span>
        </div>
        <div class="code-box">{{ item.code }}</div>
        <div class="num-box">{{ item.num }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import moment from 'moment'

  import TabBottom from './Componenets/tabBottom.vue'
  import TabCenter from './Componenets/tabCenter.vue'
  import TabTop from './Componenets/tabTop.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'

  import { getAssetsFile } from '@/utils/index'
  import lib from '@/utils/lib'
  const topList = ref([
    { name: '沥青路格总数', num: '309', subName: '沥青路面里程(KM)', subNum: '55.33' },
    { name: '水泥路格总数', num: '1', subName: '水泥路面里程(KM)', subNum: '0.35' }
  ])
  const bottomList = ref([
    { name: '路面综合评价指数', code: 'PQI', num: 82.758 },
    { name: '路面损坏状况指数', code: 'PCI', num: 86.73 },
    { name: '路面行驶质量指数', code: 'RQI', num: 3.84 }
  ])
  const resultValue = ref(null)
  const overallSituation = () => {
    const yearMonthValue = lib.store().screen.yearMonthValue
    if (!yearMonthValue) {
      topList.value[0].num = '-'
      topList.value[0].subNum = '-'
      topList.value[1].num = '-'
      topList.value[1].subNum = '-'
      return
    }

    const year = new Date(yearMonthValue).getFullYear()
    const month = new Date(yearMonthValue).getMonth() + 1
    const { startDate, endDate } = lib.utils.getMonthStartAndEnd(year, month)
    const params = {
      projectId: lib.store().screen.projectId,
      startDate: `${startDate}`,
      endDate: `${endDate}`,
      roadType: lib.store().screen.selectedRoadType
    }

    lib.api.bigScreenEvaluateApi.overallSituation(params).then((res) => {
      if (res.success) {
        resultValue.value = res.result
        const { structureResourceLQCount, mileageValueLQ, structureResourceSNCount, mileageValueSN } = res.result
        topList.value[0].num = structureResourceLQCount
        topList.value[0].subNum = mileageValueLQ
        topList.value[1].num = structureResourceSNCount
        topList.value[1].subNum = mileageValueSN
      }
    })
  }
  watch(
    () => [lib.store().screen.projectId, lib.store().screen.yearMonthValue, lib.store().screen.selectedRoadType],
    () => {
      overallSituation()
    },
    {
      immediate: true
    }
  )
  // onMounted(() => {
  //   overallSituation()
  // })

  watch(
    () => [lib.store().screen.projectId, lib.store().screen.yearMonthValue, lib.store().screen.selectedRoadType],
    ([projectId, yearMonthValue, selectedRoadType]) => {
      bottomList.value[0].num = '-'
      bottomList.value[1].num = '-'
      bottomList.value[2].num = '-'
      if (yearMonthValue) {
        const startDate = moment(yearMonthValue).format('YYYY-MM-DD 00:00:00')
        const endDate = moment(yearMonthValue).endOf('month').format('YYYY-MM-DD 23:59:59')
        lib.api.bigScreenEvaluateApi.latestRoadAvgEvaluate({ startDate, endDate, roadType: lib.store().screen.selectedRoadType }).then((res) => {
          if (res.success && res.result) {
            bottomList.value[0].num = res.result?.avgPqi ?? '-'
            bottomList.value[1].num = res.result?.avgPci ?? '-'
            bottomList.value[2].num = res.result?.avgRqi ?? '-'
          }
        })
      }
    },
    {
      immediate: true
    }
  )
</script>

<style scoped lang="scss">
  .pavement-evaluation-condition {
    .top-box {
      display: flex;
      width: 776px;
      height: 287px;
      margin: 0 auto;
      margin-top: 12px;
      background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/topBg.png');
      background-size: 100% 100%;
      &-arrow {
        display: flex;
        flex-direction: column;
        justify-content: space-around;
      }
      &-left {
        display: flex;
        flex-direction: column;
        width: 247px;
        height: 255px;
        padding: 0 12px;
        margin: 12px 7px 20px 11px;
        background: linear-gradient(180deg, rgb(0 113 136 / 0%) 0%, rgb(0 161 206 / 18%) 100%);
        border-radius: 6px;
        img {
          width: 152px;
          height: 95px;
          margin: 4px auto 12px;
        }
        .line {
          width: 215px;
          height: 0;
          margin: 10px 0;
          border: 1px solid #9fd7f8;
        }
        .row {
          display: flex;
          justify-content: space-evenly;
          .title {
            margin-top: 4px;
            font-family: 'Source Han Sans CN';
            font-size: 24px;
            line-height: 31px;
            color: #ffffff;
          }
          .num {
            font-family: PangMenZhengDao;
            font-size: 42px;
            line-height: 42px;
            color: #00f6ff;
          }
        }
      }
      &-right {
        display: flex;
        flex-direction: column;
        .right-item {
          display: flex;
          width: 479px;
          height: 123px;
          padding: 10px 0 5px 30px;
          margin-top: 10px;
          background: linear-gradient(180deg, rgb(0 113 136 / 0%) 0%, rgb(0 162 208 / 18%) 100%);
          border-radius: 6px;
          img {
            width: 88px;
            height: 108px;
          }
          .line {
            width: 0;
            height: 83px;
            margin: 0 18px;
            border: 1px solid #9fd7f8;
          }
          .text-box {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            justify-content: space-around;
            .name {
              font-family: 'Source Han Sans CN';
              font-size: 22px;
              color: #ffffff;
            }
            .num {
              font-family: PangMenZhengDao;
              font-size: 47px;
              color: #00f6ff;
            }
          }
        }
      }
    }
    .bottom-box {
      display: flex;
      justify-content: space-evenly;
      .bottom-item {
        flex-direction: column;
        width: 260px;
        height: 236px;
        padding-top: 16px;
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/bottomBg.png');
        background-size: 100% 100%;
        .title-box {
          display: flex;
          padding-left: 21px;
          img {
            width: 87px;
            height: 57px;
            margin-top: 9px;
          }
          .name {
            padding: 5px 8px;
            font-family: 'PangMenZhengDaoBiaoTiTiMianFeiBan-4';
            font-size: 28px;
            line-height: 28px;
            color: #ffffff;
          }
        }
        .code-box {
          display: flex;
          align-items: center;
          padding: 18px 27px 0 28px;
          font-family: 'Source Han Sans CN';
          font-size: 35px;
          font-weight: bold;
          color: #ffffff;
          &::before {
            display: block;
            width: 57px;
            height: 7px;
            margin-right: 20px;
            content: '';
            background-image: url('@/assets/ScreenLeft/bgline.png');
            background-size: cover;
          }
          &::after {
            display: block;
            width: 57px;
            height: 7px;
            margin-left: 20px;
            content: '';
            background-image: url('@/assets/ScreenLeft/bgline2.png');
            background-size: cover;
          }
        }
        .num-box {
          font-family: PangMenZhengDao;
          font-size: 55px;
          color: #00f6ff;
          text-align: center;
        }
      }
    }
  }
</style>
