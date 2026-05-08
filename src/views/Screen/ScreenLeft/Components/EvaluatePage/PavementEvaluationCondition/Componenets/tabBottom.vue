<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-06-05 14:53:28
 * @LastEditors: fuyunzhi 2064721847@qq.com
 * @LastEditTime: 2024-06-11 15:49:15
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\EvaluatePage\PavementEvaluationCondition\Componenets\tabBottom.vue
 * @Description:
 *
-->
<template>
  <div class="tab-item">
    <div class="item-header">
      <div class="item-header-icon" :class="item.iconName"></div>
      <div class="item-header-title">{{ item.title }}</div>
    </div>
    <div class="item-content">
      <div class="name">{{ item.name[0] }}</div>
      <div class="value">{{ item.value[0] }}</div>
    </div>
  </div>
</template>
<script setup>
  defineProps({
    item: {
      type: Object,
      default: () => {}
    }
  })
</script>
<style scoped lang="scss">
  .tab-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-around;
    width: 273px;
    height: 194px;
    background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabBgBottom.png') no-repeat;
    .item-header {
      display: flex;
      align-items: center;
      justify-content: space-around;
      height: 100px;
      .item-header-icon {
        width: 81px;
        height: 54px;
      }
      .tabIconBottom1 {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabIconBottom1.png') no-repeat;
      }
      .tabIconBottom2 {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabIconBottom2.png') no-repeat;
      }
      .tabIconBottom3 {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabIconBottom3.png') no-repeat;
      }
      .item-header-title {
        width: 123px;
        height: 60px;
        margin-left: 19px;
        font-family: PangMenZhengDao;
        font-size: 30px;
        font-style: normal;
        font-weight: 400;
        line-height: 30px;
        color: #ffffff;
      }
    }
    .item-content {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 90px;
      .name {
        margin-right: 22px;
        font-family: 'Source Han Sans CN';
        font-size: 26px;
        font-style: normal;
        font-weight: 400;
        line-height: 26px;
        color: #ffffff;
      }
      .value {
        margin-top: 10px;
        font-family: PangMenZhengDao;
        font-size: 50px;
        font-style: normal;
        font-weight: 400;
        line-height: 50px;
        color: #73fff5;
        letter-spacing: 3px;
      }
    }
  }
</style>
