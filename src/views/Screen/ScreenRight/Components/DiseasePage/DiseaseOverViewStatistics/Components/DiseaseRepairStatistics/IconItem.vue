<template>
  <div class="icon-item">
    <div class="num mb9">
      <span class="text-63" :style="{ color: data.color }">{{ data.value }}</span>
      <span class="num-unit ml5">{{ data.unit }}</span>
    </div>
    <img width="182" height="105" :src="lib.utils.getAssetsFile(`ScreenRight/DiseasePage/${data.icon}.png`)" alt="" />
    <div class="name">{{ data.name }}</div>
  </div>
</template>

<script setup>
  import lib from '@/utils/lib'
  defineProps({
    data: {
      type: Object,
      default: () => ({})
    }
  })
</script>

<style lang="scss" scoped>
  .icon-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 268px;
    cursor: pointer;
    .name {
      // width: 215px;
      height: 59px;
      margin-top: 10px;
      font-family: 'Source Han Sans SC';
      font-size: 31px;
      font-weight: 400;
      line-height: 59px;
      color: #ffffff;
      text-align: center;
      background: url('@/assets/ScreenRight/DiseasePage/iconBg.png') no-repeat;
      background-size: 100% 100%;
    }
    .num {
      display: flex;
      align-items: center;
      font-family: PangMenZhengDao;
      font-size: 40px;
      font-weight: 400;
      color: #ffffff;
      .num-unit {
        font-family: 'Source Han Sans SC';
        font-size: 37px;
        font-weight: 500;
        color: #ffffff;
      }
    }
  }
</style>
