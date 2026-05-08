<template>
  <div class="disease-pop-com">
    <div class="row">
      <span class="name">病害线索类型</span>
      <span class="text">{{ props?.data?.diseaseType || '--' }}</span>
    </div>
    <!-- <div class="row">
      <span class="name">工单名称</span>
      <span class="text">{{ props?.data?.inspectionPlanName || '--' }}</span>
    </div> -->
    <div class="row">
      <span class="name">病害线索采集时间</span>
      <span class="text">{{ props?.data?.collectTime ? moment(props?.data?.collectTime).format('YYYY-MM-DD HH:mm:ss') : '--' }}</span>
    </div>
  </div>
</template>

<script setup>
  import moment from 'moment'
  const props = defineProps({
    data: {
      type: Object,
      default: () => {}
    }
  })
  onMounted(() => {})
</script>

<style scoped lang="scss">
  .disease-pop-com {
    // width: 233px;
    width: 440px;
    min-height: 97px;
    padding: 15px 10px;
    background: red;
    background: url('@/assets/ScreenMiddle/OverviewPage/diseasePopBg.png') no-repeat center;
    background-size: 100% 100%;
    .row {
      .name {
        font-family: 'Source Han Sans CN';
        font-size: 22px;
        font-style: normal;
        font-weight: bold;
        color: #1ec1ff;
        text-align: left;
        text-transform: none;
      }
      .text {
        padding-left: 10px;
        font-family: 'Source Han Sans CN';
        font-size: 22px;
        font-style: normal;
        font-weight: 400;
        color: #cff2ff;
        text-align: left;
        text-transform: none;
      }
    }
  }
</style>
