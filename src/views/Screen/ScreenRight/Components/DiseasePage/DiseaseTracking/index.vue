<!-- 病害响应跟踪 -->
<template>
  <div class="disease-tracking">
    <XJHeaderCard title="病害响应跟踪"></XJHeaderCard>
    <div class="title ml-6 mt-21">
      <span>近30天新增病害数</span>
      <span class="num">75</span>
      <span>条</span>
    </div>
    <div class="card1">
      <div class="one">
        <span :class="`item ${activeName == '发现病害' ? 'active' : ''}`" @click="handleClick('发现病害')">
          发现病害
          <span class="num">75</span>
          <span class="unit">条</span>
        </span>
        <img class="img-arrow" src="@/assets/ScreenRight/DiseasePage/arrowTop.png" />
      </div>
      <div class="two">
        <span :class="`item ${activeName == '已派单' ? 'active' : ''}`" @click="handleClick('已派单')">
          已派单
          <span class="num">72</span>
          <span class="unit">条</span>
        </span>
        <span :class="`item ${activeName == '未派单' ? 'active' : ''}`" @click="handleClick('未派单')">
          未派单
          <span class="num">3</span>
          <span class="unit">条</span>
        </span>
        <img class="img-arrow" src="@/assets/ScreenRight/DiseasePage/arrowTop.png" />
      </div>
      <div class="three">
        <span :class="`item ${activeName == '已响应' ? 'active' : ''}`" @click="handleClick('已响应')">
          已响应
          <span class="num">69</span>
          <span class="unit">条</span>
        </span>
        <span :class="`item ${activeName == '未响应' ? 'active' : ''}`" @click="handleClick('未响应')">
          未响应
          <span class="num">3</span>
          <span class="unit">条</span>
        </span>
      </div>
    </div>
    <el-carousel trigger="click" height="600px">
      <el-carousel-item>
        <div class="bottom-title">病害类型统计</div>
        <ItemChart></ItemChart>
      </el-carousel-item>
      <el-carousel-item>
        <div class="bottom-title">工单列表</div>
        <classType></classType>
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<script setup lang="jsx">
  import { ref } from 'vue'

  import classType from './Components/classType.vue'
  import ItemChart from './Components/itemChart.vue'
  import SelectList from '@/components/SelectList/index.vue'
  import SelectWeek from '@/components/SelectWeek/index.vue'
  import TableCon from '@/components/TableCon/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  import MyChart from '@/components/MyChart/index.vue'

  import lib from '@/utils/lib'
  const activeName = ref('发现病害')
  const handleClick = (value) => {
    activeName.value = value
  }
</script>

<style scoped lang="scss">
  .disease-tracking {
    .title {
      width: 501px;
      height: 63px;
      padding-left: 24px;
      font-family: 'Alibaba PuHuiTi';
      font-size: 32px;
      font-style: normal;
      font-weight: 400;
      line-height: 64px;
      color: #ffffff;
      text-align: left;
      text-transform: none;
      background: url('@/assets/ScreenRight/DiseasePage/addDisease.png') no-repeat center;

      // border-left: 5px solid #01a3fe;
      .num {
        position: relative;
        margin-left: 100px;

        // font-size: 36px;
        // font-weight: bold;
        font-family: PangMenZhengDao;
        font-size: 50px;
        font-style: normal;
        font-weight: 400;
        color: #21f0ff;
        text-align: left;
        text-transform: none;
      }
    }
    .card1 {
      display: flex;
      justify-content: space-between;
      width: 832px;
      height: 361px;
      padding: 0 31px;
      background: url('@/assets/ScreenRight/DiseasePage/topBg.png') no-repeat center;
      > div {
        position: relative;
        text-align: right;
      }
      .one {
        padding-top: 150px;
        .img-arrow {
          position: absolute;
          bottom: 65px;
        }
      }
      .two {
        padding-top: 100px;
        .img-arrow {
          position: absolute;
          top: 50px;
        }
      }
      .three {
        padding-top: 20px;
      }
      .item {
        display: inline-block;
        width: 205px;
        height: 98px;
        margin-bottom: 20px;
        font-family: 'Source Han Sans CN';
        font-size: 24px;
        font-style: normal;
        font-weight: bold;
        line-height: 98px;
        color: #97edff;
        text-align: center;
        text-transform: none;
        cursor: pointer;
        background: url('@/assets/ScreenRight/DiseasePage/noActiveIconBg.png') no-repeat center;
        background-size: 100% 100%;
        &.active {
          color: #ffffff;
          background: url('@/assets/ScreenRight/DiseasePage/activeIconBg.png') no-repeat center;
          background-size: 100% 100%;
        }
      }
    }
    .bottom-title {
      position: relative;
      padding-top: 10px;
      padding-left: 20px;
      font-size: 32px;
      color: #ffffff;
      &::before {
        position: absolute;
        left: 0;
        display: inline-block;
        width: 5px;
        height: 40px;

        // margin-top: 10px;
        content: '';
        background: #21f0ff;
      }
    }
  }
</style>
