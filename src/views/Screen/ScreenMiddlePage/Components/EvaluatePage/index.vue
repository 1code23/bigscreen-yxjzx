<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-06-12 09:58:09
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-03-27 16:48:44
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenMiddlePage\Components\EvaluatePage\index.vue
 * @Description:
 *
-->
<template>
  <div class="evaluate-page-middle">
    <Fraction />
    <div class="evaluate-month">
      <div class="title">评价月份</div>
      <SelectYearMonth mt-5 :clearable="false" v-model:value="yearMonthValue"></SelectYearMonth>
    </div>
    <RoadTypeSwitch />
  </div>
  <legendRange class="absolute top-1550 right-20"></legendRange>
</template>

<script setup>
  import moment from 'moment'

  import Fraction from './Components/Fraction/index.vue'
  import RoadTypeSwitch from './Components/roadTypeSwitch.vue'
  import legendRange from './legendRange.vue'
  import SelectList from '@/components/SelectList/index.vue'
  import SelectYearMonth from '@/components/SelectYearMonth/index.vue'

  import lib from '@/utils/lib'
  const { screen } = lib.store()
  const yearMonthValue = ref(screen.yearMonthValue)
  watch(
    () => yearMonthValue.value,
    (value) => {
      screen.yearMonthValue = yearMonthValue.value
    }
  )
  watch(
    () => screen.projectId,
    async (val) => {
      yearMonthValue.value = ''
      await nextTick()
      getLastEvaluateMonth()
    }
  )

  const getLastEvaluateMonth = () => {
    lib.api.bigScreenEvaluateApi.latestEvaluateManage({}).then((res) => {
      if (res.success && res.result?.startDate) {
        yearMonthValue.value = moment(res.result.startDate).format('YYYY-MM')
      }
    })
  }

  onMounted(() => {
    getLastEvaluateMonth()
  })
</script>
<style lang="scss" scoped>
  .evaluate-page-middle {
    .evaluate-month {
      position: relative;
      top: 25px;
      left: 750px;
      display: flex;
      justify-content: space-around;
      width: 653px;
      height: 70px;
      background: url('@/assets/ScreenMiddle/EvaluatePage/bg.png') no-repeat;
      .title {
        height: 70px;
        margin-left: 60px;
        font-family: 'Source Han Sans CN';
        font-size: 34px;
        font-style: normal;
        font-weight: bold;
        line-height: 70px;
        color: #ffffff;
      }
    }
  }
</style>
