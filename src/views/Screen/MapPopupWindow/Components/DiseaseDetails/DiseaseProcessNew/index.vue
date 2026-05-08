<!-- 病害流程 -->
<template>
  <div class="DiseaseProcessNew">
    <ProcessItem pos-absolute :style="{ left: item.left, top: item.top }" v-for="(item, index) in processList" :key="index" :data="item"></ProcessItem>
    <img
      pos-absolute
      :style="{ left: item.left, top: item.top }"
      v-for="(item, index) in arrowList"
      :key="index"
      :src="utils.getAssetsFile(`MapPopupWindow/${item.icon}.png`)" />
  </div>
</template>

<script setup>
  import moment from 'moment'

  import ProcessItem from './processItem.vue'

  import lib from '@/utils/lib'
  const { api, utils } = lib
  // 如果当前病害处置策略是集中处理、立即处置、日常养护、随手修，那就是处置维修这个框标绿
  // 如果处置策略是观察，则跟踪观察标绿

  // 如果维修状态是已修复则已修复标绿
  // 如果维修状态是待修复、未修复则未修复标绿
  const props = defineProps({
    diseaseWorkOrder: {
      type: Object,
      default: () => {}
    }
  })
  // 箭头
  const arrowList = ref([
    {
      icon: 'arrow1',
      left: '190px',
      top: '118px'
    },
    {
      icon: 'arrow-b',
      left: '342px',
      top: '35px'
    },
    {
      icon: 'arrow2',
      left: '580px',
      top: '50px'
    },
    {
      icon: 'arrow-b',
      left: '687px',
      top: '35px'
    }
  ])

  // todo 临时写死
  const processList = ref([
    {
      title: '已派单',
      type: 'autoCheckDate',
      date: computed(() => (props.diseaseWorkOrder?.recordCreateDate ? moment(props.diseaseWorkOrder.recordCreateDate).format('YYYY-MM-DD HH:mm:ss') : '--')),
      actived: false,
      left: '0px',
      top: '87px'
    },
    {
      title: '处置维修',
      actived: computed(() => {
        // 随手修、立即处置、集中处理、日常养护、
        let arr = ['ssx', 'ljcz', 'jzcl', 'rcyh']
        return arr.includes(props.diseaseWorkOrder?.disposalStrategy)
      }),
      left: '407px',
      top: '14px'
    },
    {
      title: '跟踪观察',
      type: 'checkDate',
      date: '',
      actived: computed(() => props.diseaseWorkOrder?.disposalStrategy == 'gc'), // 如果处置策略是观察，则跟踪观察标绿
      left: '407px',
      top: '160px'
    },
    {
      title: '已修复',
      type: 'dispatchDate',
      date: '',
      actived: computed(() => props.diseaseWorkOrder?.repairStatus == 'ywx'), // 已维修
      left: '764px',
      top: '14px'
    },
    {
      title: '未修复',
      type: 'finishDate',
      date: '',
      actived: computed(() => {
        // 待维修、未维修
        let arr = ['dwx', 'wwx']
        return arr.includes(props.diseaseWorkOrder?.repairStatus)
      }),
      left: '764px',
      top: '160px'
    }
  ])

  const handleDate = (date) => {
    return moment(date).format('YYYY-MM-DD hh:mm:ss')
  }
  // 病害工单详情
  const diseaseWorkOrderApi = (id) => {
    api.diseaseWorkOrderApi.get({ id }).then((res) => {
      if (res.success) {
        // 处置方式 jhbh_czfs disposalStrategy
        // 病害维修反馈 jhbh_wxzt diseaseWorkOrder.repairStatus
        const { disposalStrategy, diseaseWorkOrder } = res.result
        processList.value[0].actived = true
        // 非持续观察 ，则处置维修节点标绿
        if (disposalStrategy && utils.getNameByCode(disposalStrategy, 'jhbh_czfs') != '持续观察') {
          processList.value[1].actived = true
        } else if (utils.getNameByCode(disposalStrategy, 'jhbh_czfs') == '持续观察') {
          // 为持续观察，则跟踪观察节点标绿
          processList.value[2].actived = true
        }

        // 为已修复，则已修复标绿，否则未修复标绿
        if (utils.getNameByCode(diseaseWorkOrder.repairStatus, 'jhbh_wxzt') == '已修复') {
          processList.value[3].actived = true
        } else if (diseaseWorkOrder.repairStatus && utils.getNameByCode(diseaseWorkOrder.repairStatus, 'jhbh_wxzt') != '已修复') {
          processList.value[4].actived = true
        }
      }
    })
  }
  watch(
    () => props.diseaseWorkOrder,
    (value) => {
      // recordCreateDate
      // if (value?.diseaseWorkOrderId) {
      //   diseaseWorkOrderApi(value.id)
      // }
    },
    {
      immediate: true
    }
  )
</script>
<style lang="scss" scoped>
  .DiseaseProcessNew {
    position: relative;
    width: 1080px;
    height: 280px;
    margin: 0 auto;
    background: url('@/assets/MapPopupWindow/DiseaseProcess.png') no-repeat center;
    background-size: 100% 100%;
  }
</style>
