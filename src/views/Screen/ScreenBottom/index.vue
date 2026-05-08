<template>
  <div :class="`ScreenBottom justify-center ${screen.activePage}`">
    <span :class="`bottom-item ${activePage == item.code ? 'active' : ''}`" v-for="(item, index) in bottomList" :key="index" @click="handleItemClick(item)">
      <!-- <img
        class="img"
        :src="getAssetsFile(`ScreenBottom/${activePage == item.code ? item.activeIcon : item.icon}.png`)"
        :style="`width:${item.width};height:${item.height};top:${item.top}`" /> -->
      <img :src="getAssetsFile(`ScreenBottom/${activePage == item.code ? item.activeIcon : item.icon}.png`)" />
      <text class="name">{{ item.name }}</text>
    </span>
  </div>
</template>

<script setup>
  import { computed, ref } from 'vue'

  import useStore from '@/store'
  import { getAssetsFile } from '@/utils/index.js'
  import lib from '@/utils/lib'
  const { screen } = useStore()
  const bottomList = ref([
    {
      name: '概览',
      code: 'OverviewPage',
      icon: 'icon1',
      activeIcon: 'activeIcon1'
    },
    {
      name: '病害',
      code: 'DiseasePage',
      icon: 'icon2',
      activeIcon: 'activeIcon2'
    },
    {
      name: '评价',
      code: 'EvaluatePage',
      icon: 'icon3',
      activeIcon: 'activeIcon3'
    }
  ])
  const activePage = computed(() => {
    return screen.activePage
  })
  const handleItemClick = (item) => {
    lib.request.cancelAllRequests?.()

    screen.activePage = item.code
  }
</script>
<style lang="scss" scoped>
  .ScreenBottom {
    position: absolute;
    bottom: 0;
    left: 50%;
    z-index: 99;
    margin-bottom: 65px;
    color: #a9e0ff;
    background-size: 100% 100%;
    transform: translateX(-50%);
    .bottom-item {
      display: flex;
      align-items: center;
      width: 335px;
      height: 115px;
      padding-left: 65px;
      margin-right: 31px;
      text-align: center;
      cursor: pointer;
      background: url('@/assets/ScreenBottom/bottomBg.png') no-repeat center;
      img {
        display: inline-block;
        margin-top: -10px;
      }
      &.active {
        background: url('@/assets/ScreenBottom/activeBottomBg.png') no-repeat center;
        .name {
          color: #d6f7ff;
        }
      }
      .name {
        display: inline-block;
        padding-left: 34px;
        margin-top: -10px;
        font-family: YouSheBiaoTiHei;
        font-size: 48px;
        font-style: normal;
        font-weight: 400;
        color: #ffffff;
        text-align: left;
        text-shadow: 0 1px 3px rgb(0 87 164 / 43%);
        text-transform: none;
      }
    }
  }
</style>
