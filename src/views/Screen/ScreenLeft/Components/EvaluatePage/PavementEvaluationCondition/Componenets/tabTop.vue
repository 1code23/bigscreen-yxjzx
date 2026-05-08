<template>
  <div class="tab-item">
    <div class="item-header">
      <div class="item-header-icon" :class="item.iconName"></div>
    </div>
    <div class="item-content">
      <div class="item-content-left">
        <div class="name">{{ item.name[0] }}</div>
        <div class="value">{{ item.value[0] }}</div>
      </div>
      <div class="item-content-divider"></div>
      <div class="item-content-right">
        <div class="name">{{ item.name[1] }}</div>
        <div class="value">
          <span>{{ item.value[1] }}</span>
          <span>KM</span>
        </div>
      </div>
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
    align-items: center;
    justify-content: center;
    width: 838px;
    height: 163px;
    background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabBgTop.png') no-repeat;
    .item-header,
    .item-content-left,
    .item-content-right {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      width: 170px;
    }
    .item-header {
      .item-header-icon {
        width: 177px;
        height: 146px;
      }
      .tabIconTop1 {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabIconTop1.png') no-repeat;
      }
      .tabIconTop2 {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabIconTop2.png') no-repeat;
      }
      .tabIconTop3 {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabIconTop3.png') no-repeat;
      }
    }
    .item-content {
      display: flex;
      align-items: center;
      justify-content: space-around;
      width: 560px;
      .item-content-left,
      .item-content-right {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 150px;
        .name {
          font-family: 'Source Han Sans CN';
          font-size: 34px;
          font-style: normal;
          font-weight: 400;
          line-height: 34px;
          color: #ffffff;
        }
        .value {
          font-family: PangMenZhengDao;
          font-size: 70px;
          font-style: normal;
          font-weight: 400;
          line-height: 70px;
          color: #73fff5;
        }
      }
      .item-content-divider {
        width: 0;
        height: 115px;
        border: 1px solid #9fd7f8;
      }
      .item-content-right {
        .value {
          span {
            &:nth-child(2) {
              margin-left: 13px;
              font-family: 'Source Han Sans CN';
              font-size: 31px;
              font-style: normal;
              font-weight: bold;
              line-height: 31px;
              color: #ffffff;
            }
          }
        }
      }
    }
  }
</style>
