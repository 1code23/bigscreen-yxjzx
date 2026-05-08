<!--
 * @Author: lugege 2307332659@qq.com
 * @Date: 2024-05-28 10:05:44
 * @LastEditors: fuyunzhi 2064721847@qq.com
 * @LastEditTime: 2024-06-11 16:25:35
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\OverviewPage\AssetPreview\Components\assetSelects.vue
 * @Description:
 *
-->
<template>
  <div class="asset-selects-container">
    <!-- <div class="allButton" @click="hancleAllClick">
      <span>全部资产</span>
      <div class="open" :class="{ close: isClose }"></div>
    </div> -->
    <div class="select-box">
      <el-scrollbar style="height: 950px">
        <div style="margin-bottom: 20px" v-for="item in options" :key="item.id">
          <div class="asset-title" @click="hancleClick(item)">
            <div class="open" :class="{ close: item.isClose }" @click="hancleClick(item)"></div>
            <img class="icon" :src="getAssetsFile(`ScreenLeft/Components/OverviewPage/${iconMap[item.name]}.png`)" />
            <div class="name">{{ item.name }}</div>
          </div>
          <div v-show="!item.isClose && item.dataList.length > 0" class="asset-container">
            <div class="left">
              <div class="line"></div>
            </div>
            <div style="padding-left: 27px">
              <div class="asset-label" v-for="label in item.dataList" :key="label.id">
                <span class="name">{{ label.name }}</span>
                <div>
                  <span class="value">{{ label.count }}</span>
                  <span class="unit">{{ label.unit }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- <div class="left">
            <div class="open" :class="{ close: item.isClose }" @click="hancleClick(item)"></div>
            <div class="line" v-if="!item.isClose"></div>
          </div>
          <div class="right">
            <div class="asset-title" @click="hancleClick(item)">
              {{ item.name }}
            </div>
            <div class="asset-label" v-for="label in item.labels" :key="label.id" v-show="!item.isClose">
              <span>{{ label.name }}</span>
              <span>{{ label.value }}</span>
            </div>
          </div> -->
        </div>
      </el-scrollbar>
    </div>
  </div>
</template>

<script setup>
  import { onMounted, ref, toRefs } from 'vue'
  import { getAssetsFile } from '@/utils/index'
  const isClose = ref(false)
  const props = defineProps({
    options: {
      type: Array,
      default: () => []
    }
  })
  const { options } = toRefs(props)
  const iconMap = {
    市政: 'sz',
    环卫: 'hw',
    绿化: 'lh',
    排水: 'ps'
  }
  onMounted(() => {
    options.value.forEach((item) => {
      item.isClose = false
    })
  })
  // 全部资产点击
  const hancleAllClick = () => {
    isClose.value = !isClose.value
    if (isClose.value) {
      options.value.forEach((item) => {
        item.isClose = true
      })
    } else {
      options.value.forEach((item) => {
        item.isClose = false
      })
    }
  }
  // 小类资产 展开收起
  const hancleClick = (item) => {
    item.isClose = !item.isClose
  }
</script>

<style lang="scss" scoped>
  .asset-selects-container {
    margin-top: 43px;
    .open {
      width: 33px;
      height: 21px;
      cursor: pointer;
      background: url('@/assets/ScreenLeft/Components/OverviewPage/open.png') no-repeat;
      background-size: cover;
      transition: all 0.3s;
      &.close {
        transform: rotate(180deg);
        transform-origin: center center;
      }
    }
    .allButton {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 282px;
      height: 60px;
      padding: 0 24px;
      font-family: 'Alibaba PuHuiTi';
      font-size: 32px;
      color: #ffffff;
      cursor: pointer;
      background: #093657;
      border: 2px solid #186797;
      border-radius: 10px;
    }
    .select-box {
      width: 828px;
      height: 100%;
      margin-top: 17px;
      background: linear-gradient(134deg, rgb(12 76 114 / 53%) 0%, rgb(14 29 101 / 39%) 100%);
      border-radius: 36px;
      box-shadow: 6px 6px 12px 1px rgb(0 34 85 / 60%);
      .asset-title {
        display: flex;
        align-items: center;

        // justify-content: center;
        width: 828px;
        height: 70px;
        padding-left: 30px;
        color: #ffffff;
        cursor: pointer;
        background: url('@/assets/ScreenLeft/Components/OverviewPage/title_new.png') no-repeat;
        background-size: cover;
        .name {
          margin-left: 26px;
          font-family: PangMenZhengDao;
          font-size: 44px;
        }
        .icon {
          margin-left: 16px;
        }
      }
      .asset-container {
        display: flex;
        justify-content: space-between;
        padding: 0 45px;
        margin-top: 20px;
        .left {
          display: flex;
          align-items: center;
        }
        .line {
          width: 3px;
          height: 100%;
          border: 3px solid #63eafd;
        }
        .asset-label {
          display: flex;
          justify-content: space-between;
          width: 733px;
          height: 76px;
          padding: 0 38px 0 28px;
          margin-top: 5px;
          font-size: 32px;
          line-height: 76px;
          color: #ffffff;
          background: url('@/assets/ScreenLeft/Components/OverviewPage/label-bg.png') no-repeat;
          background-size: cover;
          .name {
          }
          .value {
            margin-right: 15px;
            font-family: PangMenZhengDao;
            font-size: 50px;
            color: #0effff;
          }
          .unit {
          }
        }
      }
      .item {
        display: flex;
        .left {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .line {
          width: 1px;
          height: 100%;
          border: 2px solid #01a3fe;
        }
        .right {
          display: flex;
          flex-direction: column;
          padding-bottom: 24px;
          font-family: 'Alibaba PuHuiTi';
          font-weight: 400;
          .asset-title {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 850px;
            height: 70px;
            padding-left: 5px;
            font-size: 30px;
            color: #ffffff;
            cursor: pointer;
            background: url('@/assets/ScreenLeft/Components/OverviewPage/title.png') no-repeat;
            background-size: cover;
          }
          .asset-label {
            display: flex;
            justify-content: space-between;
            width: 805px;
            padding: 12px 38px 12px 28px;
            margin-top: 20px;
            font-size: 28px;
            line-height: 28px;
            color: #ffffff;
            border-bottom: 1px dashed #01a3fe;
          }
        }
      }
    }
  }
</style>
