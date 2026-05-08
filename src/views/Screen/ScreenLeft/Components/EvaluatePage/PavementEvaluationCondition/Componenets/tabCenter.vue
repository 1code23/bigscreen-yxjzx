<template>
  <div class="tab-item">
    <div class="item-header">
      <div class="item-header-icon" :class="item.iconName"></div>
      <div class="item-header-title">{{ item.title }}</div>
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
    width: 411px;
    height: 267px;
    background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabBgCenter.png') no-repeat;
    .item-header,
    .item-content-left,
    .item-content-right {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
    }
    .item-header {
      position: relative;
      .item-header-icon {
        width: 123px;
        height: 152px;
      }
      .tabIconCenter1 {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabIconCenter1.png') no-repeat;
      }
      .tabIconCenter2 {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/tabIconCenter2.png') no-repeat;
      }
      .item-header-title {
        position: absolute;
        bottom: 23px;
        width: 66px;
        height: 22px;
        font-family: 'PangMenZhengDaoBiaoTiTiMianFeiBan-4';
        font-size: 22px;
        font-style: normal;
        font-weight: 400;
        line-height: 22px;
        color: #ffffff;
      }
    }
    .item-content {
      display: flex;
      align-items: center;
      justify-content: space-around;
      width: 250px;
      .item-content-left,
      .item-content-right {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        height: 110px;
        .name {
          font-family: 'Source Han Sans CN';
          font-size: 32px;
          font-style: normal;
          font-weight: 400;
          line-height: 32px;
          color: #ffffff;
        }
        .value {
          font-family: 'PangMenZhengDaoBiaoTiTiMianFeiBan-4';
          font-size: 51px;
          font-style: normal;
          font-weight: 400;
          line-height: 51px;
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
              margin-left: 4px;
              font-family: 'Source Han Sans CN';
              font-size: 25px;
              font-style: normal;
              font-weight: bold;
              line-height: 25px;
              color: #ffffff;
            }
          }
        }
      }
    }
  }
</style>
