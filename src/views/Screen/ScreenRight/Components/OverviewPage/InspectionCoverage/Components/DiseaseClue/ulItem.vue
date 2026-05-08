<template>
  <div class="disease-clue-ul-item">
    <span class="time">{{ item?.collectTime ? moment(item.collectTime).format('YYYY-MM-DD HH:mm:ss') : '--' }}</span>
    <span class="text-ellipsis status" :title="lib.utils.getNameByCode(item?.inspectionMethod, 'jhb_xjfs') || '--'">
      {{ lib.utils.getNameByCode(item?.inspectionMethod, 'jhb_xjfs') || '--' }}
    </span>
  </div>
</template>

<script setup>
  import moment from 'moment'

  import lib from '@/utils/lib'
  const props = defineProps({
    item: {
      type: Object,
      default: () => {}
    }
  })
</script>

<style scoped lang="scss">
  .disease-clue-ul-item {
    display: flex;
    justify-content: space-between;
    width: 372px;
    height: 64px;
    padding: 0 5px;
    margin-top: 16px;
    line-height: 64px;
    background: url('@/assets/ScreenRight/OverviewPage/liBg.png') no-repeat center;
    .text-ellipsis {
      overflow: hidden; /* 隐藏溢出的内容 */
      text-overflow: ellipsis; /* 溢出部分用省略号表示 */
      white-space: nowrap; /* 防止文本换行 */
    }
    .time {
      font-family: 'Source Han Sans SC';
      font-size: 26px;
      font-style: normal;
      font-weight: 400;
      color: #ffffff;
      text-align: left;
      text-transform: none;
    }
    .status {
      width: 100px;
      font-family: 'PangMenZhengDaoBiaoTiTiMianFeiBan-4';
      font-size: 32px;
      font-style: normal;
      font-weight: 400;
      color: #ff9d00;
      text-align: center;
      text-transform: none;
    }
  }
</style>
