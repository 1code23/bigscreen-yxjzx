<template>
  <div class="processItem" :class="{ 'item-actived': data?.actived }">
    <div class="title">{{ data?.title }}</div>
    <div class="date">{{ data?.date }}</div>
  </div>
</template>

<script setup>
  defineProps({
    data: {
      type: Object,
      default: () => {}
    }
  })
</script>
<style lang="scss" scoped>
  .processItem {
    // padding-top: 2px;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    width: 176px;
    height: 98px;
    font-family: 'Source Han Sans CN', 'Source Han Sans CN';
    font-weight: bold;
    text-align: center;
    background: url('@/assets/MapPopupWindow/processItemBg.png') no-repeat;
    background-size: 100% 100%;
    .title {
      height: 40px;
      font-size: 34px;
      line-height: 40px;
      color: #97edff;
    }
    .date {
      height: 40px;
      font-size: 14px;
      line-height: 30px;
      color: #ffffff;
    }
  }
  .item-actived {
    background: url('@/assets/MapPopupWindow/processItemActivedBg.png') no-repeat;
    background-size: 100% 100%;
    .title {
      color: #97fff1;
    }
  }
</style>
