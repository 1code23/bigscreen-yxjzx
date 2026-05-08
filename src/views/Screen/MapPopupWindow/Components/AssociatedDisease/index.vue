<template>
  <div class="associated-disease">
    <PopTitle @handleClose="handleClose">关联病害</PopTitle>
    <div class="body-con">
      <div class="title-top">周围2m范围内</div>
      <RowItem title="细微横向裂缝" text="2024-01-30" color="#fff"></RowItem>
      <RowItem title="照片：" color="#fff" class="mb-30">
        <template #text>
          <div style="width: 278.61px; height: 152.79px; border: 2px solid #01a3fe"></div>
        </template>
      </RowItem>
      <RowItem title="轻微横向裂缝" text="2024-05-30" color="#fff"></RowItem>
      <RowItem title="照片：" color="#fff" class="mb-30">
        <template #text>
          <div style="width: 278.61px; height: 152.79px; border: 2px solid #01a3fe"></div>
        </template>
      </RowItem>
      <RowItem title="严重横向裂缝" text="2024-01-30" color="#fff"></RowItem>
      <RowItem title="照片：" color="#fff">
        <template #text>
          <div style="width: 278.61px; height: 152.79px; border: 2px solid #01a3fe"></div>
        </template>
      </RowItem>
    </div>
  </div>
</template>

<script>
  export default {
    name: ''
  }
</script>
<script setup>
  import { reactive, ref } from 'vue'

  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'
  const handleClose = inject('handleClose')
</script>

<style scoped lang="scss">
  .associated-disease {
    // width: 574px;
    // height: 716px;
    width: 600px;
    height: 886px;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/AssociatedDiseaseBg.png') no-repeat center;
    background-size: cover;
    .body-con {
      padding: 0 37px;
      .title-top {
        display: inline-block;
        height: 49px;
        padding: 0 15px;
        margin-bottom: 7px;
        font-family: 'Source Han Sans CN';
        font-size: 28px;
        font-style: normal;
        font-weight: bold;
        line-height: 49px;
        color: #ffffff;
        text-align: left;
        text-align: center;
        text-transform: none;
        background: rgb(0 177 255 / 55%);
        border-radius: 36px;
      }
    }
  }
</style>
