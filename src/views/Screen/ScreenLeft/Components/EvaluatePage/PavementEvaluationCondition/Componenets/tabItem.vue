<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-05-22 17:13:30
 * @LastEditors: fuyunzhi 2064721847@qq.com
 * @LastEditTime: 2024-05-23 10:10:37
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\EvaluatePage\PavementEvaluationCondition\Componenets\tabItem.vue
 * @Description:
 *
-->
<template>
  <div class="tab-item">
    <div class="item-header">
      <div class="item-header-icon" :class="item.name"></div>
      <div class="item-header-title">{{ item.title }}</div>
    </div>
    <div class="item-content">
      <div class="item-content-left">
        <div class="name">{{ item.type == 1 ? '总数' : '总评' }}</div>
        <div class="value">{{ item.value1 }}</div>
      </div>
      <div class="item-content-divider"></div>
      <div class="item-content-right">
        <div class="name">{{ item.type == 1 ? '总长' : '优良率' }}</div>
        <div class="value">
          <span>{{ item.value2 }}</span>
          <span>{{ item.type == 1 ? 'KM' : '%' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
  //   import { ref, onMounted } from 'vue'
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
    justify-content: space-around;
    width: 440px;
    height: 246px;
    background: linear-gradient(180deg, #09334fcc 0%, #0b456c80 100%);
    border: 2px solid #105f92;
    border-radius: 10px;
    .item-header,
    .item-content-left,
    .item-content-right {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
    }
    .item-header {
      height: 124px;
      .item-header-title {
        height: 34px;
        font-family: PangMenZhengDao;
        font-size: 34px;
        font-style: normal;
        font-weight: 400;
        line-height: 34px;
        color: #b2e0f4;
        text-align: center;
        letter-spacing: 2px;
      }
      .item-header-icon {
        width: 76px;
        height: 76px;
      }
      .luduan {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/luduan.png') no-repeat;
      }
      .liqinglu {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/liqinglu.png') no-repeat;
      }
      .shuinilu {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/shuinilu.png') no-repeat;
      }
      .pqi {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/pqi.png') no-repeat;
      }
      .pci {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/pci.png') no-repeat;
      }
      .rqi {
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/rqi.png') no-repeat;
      }
    }
    .item-content {
      display: flex;
      align-items: center;
      justify-content: space-around;
      width: 280px;
      .item-content-left,
      .item-content-right {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        height: 125px;
      }
      .item-content-left {
        font-family: PangMenZhengDao;
        font-size: 34px;
        font-style: normal;
        font-weight: 400;
        line-height: 34px;
        color: #ffffff;
      }
      .item-content-divider {
        width: 2px;
        height: 180px;
        background: url('@/assets/ScreenLeft/Components/EvaluatePage/PavementEvaluationCondition/itemDivider.png') no-repeat;
      }
      .item-content-right {
        font-family: PangMenZhengDao;
        font-size: 34px;
        font-style: normal;
        font-weight: 400;
        line-height: 34px;
        .name {
          color: #ffffff;
        }
        .value {
          color: #39ff88;
          span {
            &:nth-child(1) {
              font-size: 36px;
            }
            &:nth-child(2) {
              font-size: 24px;
            }
          }
        }
      }
    }
  }
</style>
