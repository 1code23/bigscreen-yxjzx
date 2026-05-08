<template>
  <div class="all-process-container">
    <Summary :statistics-data="statisticsData" />
    <Details class="mt-16" :statistics-data="statisticsData" />
    <Manual class="mt-16" :statistics-data="statisticsData" />
    <Dispatch class="mt-16" :statistics-data="statisticsData" />
  </div>
</template>

<script setup lang="ts">
  import moment from 'moment'

  import Details from './components/details.vue'
  import Dispatch from './components/dispatch.vue'
  import Manual from './components/manual.vue'
  import Summary from './components/summary.vue'

  import lib from '@/utils/lib'

  interface Props {
    dateTime: string[]
  }

  const props = withDefaults(defineProps<Props>(), {
    dateTime: () => []
  })

  const statisticsData = ref({})
  const getData = () => {
    if (props.dateTime?.length === 2) {
      lib.api.overviewApi
        .diseaseProcessStatistics({
          startDate: moment(props.dateTime[0]).format('YYYY-MM-DD 00:00:00'),
          endDate: moment(props.dateTime[1]).format('YYYY-MM-DD 23:59:59')
        })
        .then((res) => {
          if (res.success) {
            statisticsData.value = res.result
            // if(lib.store().screen.projectId==132){
            //   if (
            //     props.dateTime &&
            //     props.dateTime[1] &&
            //     moment(props.dateTime[1]).format('MM-DD') === '12-05'
            //   ) {
            //     // 此处可添加12-05的专属逻辑
            //     statisticsData.value.autoCheckCount = 1645//需人工校核
            //     statisticsData.value.checkTrueCount = 1645//已校核
            //     statisticsData.value.checkFalseCount = 0//校核中
            //     statisticsData.value.ypdCount = 343//已派单
            //   }
            // }
          }
        })
    }
  }
  watch(
    [() => props.dateTime, () => lib.store().screen.projectId],
    () => {
      getData()
    },
    {
      immediate: true
    }
  )
</script>

<style scoped lang="scss">
  .all-process-container {
    width: 100%;
    height: 100%;
  }
</style>
