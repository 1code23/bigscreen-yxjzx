<template>
  <div class="class-type-overview-page">
    <ul>
      <li :class="activeIcon == index ? 'active' : ''" v-for="(item, index) in ulList" :key="index" @click="handleClick(item, index)">
        <div class="img">
          <img :src="getAssetsFile(`ScreenMiddle/OverviewPage/ClassTypeIcon${item.icon}.png`)" />
        </div>

        <div class="li-right">
          <div class="top-text">
            <span class="num">
              {{ item.num }}
            </span>
            {{ item.unit }}
          </div>
          <div class="name">{{ item.name }}</div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
  import { ref } from 'vue'

  import { getAssetsFile } from '@/utils/index.js'
  const ulList = ref([
    {
      name: '巡检车辆',
      icon: '1',
      num: 2,
      unit: '台'
    },
    {
      name: '巡检设备',
      icon: '2',
      num: 2,
      unit: '台'
    },
    {
      name: '巡检人员',
      icon: '3',
      num: 2,
      unit: '人'
    },
    {
      name: '工程师',
      icon: '4',
      num: 2,
      unit: '人'
    }
  ])
  const activeIcon = ref(-1)
  const handleClick = (item, index) => {
    if (index === activeIcon.value) {
      activeIcon.value = -1
      return
    }
    activeIcon.value = index
  }
</script>

<style scoped lang="scss">
  .class-type-overview-page {
    position: absolute;
    top: 1480px;

    // right: -900px;
    // bottom: -1800px;
    right: 0;
    width: 294px;
    height: 443px;
    color: #ffffff;

    // background: rgb(2 30 46 / 80%);
    background: url('@/assets/ScreenMiddle/OverviewPage/classTypeBg.png') no-repeat center;
    background-size: cover;
    border-radius: 5px;
    ul {
      padding: 21px 0;
      li {
        display: flex;
        height: 99px;
        padding: 15px 0 0 40px;
        cursor: pointer;
        &.active {
          background: linear-gradient(90deg, rgb(7 150 245 / 0%) 0%, rgb(75 224 255 / 32%) 50%, rgb(7 150 245 / 0%) 100%);
          border-radius: 0;
        }
        .img {
          display: inline-block;
          width: 66px;
        }
        .li-right {
          padding-left: 34px;
          .top-text {
            font-family: PangMenZhengDao;
            font-size: 26px;
            font-style: normal;
            font-weight: 400;
            line-height: 32px;
            color: #ffffff;
            text-align: center;
            text-transform: none;
            .num {
              font-family: PangMenZhengDao;
              font-size: 32px;
              font-style: normal;
              font-weight: 400;
              color: #2ddbff;
              text-align: left;
              text-transform: none;
            }
          }
          .name {
            font-family: 'Alibaba PuHuiTi';
            font-size: 28px;
            font-style: normal;
            font-weight: 400;
            line-height: 33px;
            color: #ffffff;
            text-align: left;
            text-transform: none;
          }
        }
      }
    }
  }
</style>
