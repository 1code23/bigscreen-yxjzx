<!--
 * @Author: 吴雨阳 2051374@tongji.edu.cn
 * @Date: 2024-05-30 11:07:03
 * @LastEditors: 吴雨阳 2051374@tongji.edu.cn
 * @LastEditTime: 2024-05-30 11:18:29
 * @FilePath: \yxjzx\src\views\Screen\MapPopupWindow\Components\AssetDetails\index.vue
 * @Description:
 *
-->
<!-- 病害详情 -->
<template>
  <div class="disease-details-popup">
    <div class="header-title">
      <h5>资产详情</h5>
      <img class="close" src="@/assets/MapPopupWindow/close.png" @click="close" />
    </div>
    <div>
      <RowItem class="row" title="资产名称:" text="路灯"></RowItem>
      <RowItem class="row" title="养护单位:" text="城建养护"></RowItem>
      <RowItem class="row" title="运营单位:" text="城建运营"></RowItem>
      <RowItem class="row" title="所属道路:" text="延安路高架"></RowItem>
      <RowItem class="row" title="所属路段:" text="陕西南路-南京南路"></RowItem>
      <RowItem class="row" title="设施类型:" text="路灯"></RowItem>
      <RowItem class="row" title="照片:">
        <template #text>
          <div style="width: 169px; height: 92px; border: 2px solid #01a3fe"></div>
        </template>
      </RowItem>
    </div>
  </div>
</template>
<script>
  export default {
    name: 'DiseaseDetails'
  }
</script>
<script setup>
  import RowItem from '../Components/RowItem/index.vue'
  const handleClose = inject('handleClose')
  const close = () => {
    handleClose()
  }
</script>

<style scoped lang="scss">
  .disease-details-popup {
    width: 574px;
    height: 676px;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsBg.png') no-repeat center;
    background-size: 100% 100%;
    .row {
      margin-bottom: 16px;
    }
    .header-title {
      position: relative;
      height: 100px;
      font-family: 'Alibaba PuHuiTi';
      font-size: 40px;
      font-style: normal;
      font-weight: 400;
      line-height: 100px;
      color: #ffffff;
      text-align: center;
      text-shadow: 0 8px 8px rgb(0 0 0 / 25%);
      text-transform: none;
      .close {
        position: absolute;
        top: 48px;
        right: 48px;
        width: 20px;
        height: 20px;
        cursor: pointer;
      }
    }
  }
</style>
