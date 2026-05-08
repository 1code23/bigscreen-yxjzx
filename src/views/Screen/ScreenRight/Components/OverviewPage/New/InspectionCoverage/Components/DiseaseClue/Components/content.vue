<template>
  <div>
    <el-scrollbar style="height: 160px" v-if="list.length">
      <div class="disease-clue-content">
        <div
          class="disease-clue-content-item"
          :class="`${item?.isNew ? 'animate__animated animate__backInLeft twinkle' : ''} ${activeId == item.id ? 'active' : ''}`"
          v-for="item in list"
          :key="item.id"
          @click="handleClickItem(item)">
          <div class="w200">{{ moment(item.collectTime).format('YYYY-MM-DD') }}</div>
          <div class="flex-1 color-#FF9D00 font-size-32 text-center">{{ item.diseaseType }}</div>
          <div class="w280 text-right text-ellipsis">{{ lib.utils.getNameByCode(item?.inspectionMethod, 'jhb_xjfs') || '--' }}</div>
        </div>
      </div>
    </el-scrollbar>
    <div v-else class="disease-clue-content-empty">
      <img src="@/assets/ScreenRight/OverviewPage/disease/noDataIcon.png" class="w30 h30 mr-16" />
      暂无数据!
    </div>
  </div>
</template>

<script setup lang="ts">
  import moment from 'moment'

  import lib from '@/utils/lib'
  import { vAutoScroll } from 'znyg-frontend-common'
  interface Props {
    list: Array<any>
    activeId: number
  }
  const props = withDefaults(defineProps<Props>(), {
    list: () => []
  })
  const emits = defineEmits(['clickItem'])
  // const list = ref([
  //   { id: 1, disease: '线裂', type: '人工巡检', date: '2024-11-04' },
  //   { id: 2, disease: '损坏', type: '人工巡检', date: '2024-11-04' },
  //   { id: 3, disease: '线裂', type: '轻量化巡检', date: '2024-11-04' },
  //   { id: 4, disease: '线裂', type: '轻量化巡检', date: '2024-11-04' },
  //   { id: 5, disease: '线裂', type: '轻量化巡检', date: '2024-11-04' },
  //   { id: 6, disease: '线裂', type: '轻量化巡检', date: '2024-11-04' }
  // ])
  const handleClickItem = (item) => {
    emits('clickItem', item)
  }
</script>

<style lang="scss" scoped>
  /* 定义关键帧动画 */
  @keyframes change-background {
    0%,
    33% {
      background-image: url('@/assets/ScreenRight/OverviewPage/disease/clueItemBg.png');
    }
    66.01%,
    100% {
      background-image: url('@/assets/ScreenRight/OverviewPage/disease/clueItemBgActive.png');
    }
  }
  .disease-clue-content {
    width: 100%;

    // height: 80px;
    overflow: hidden;
    .disease-clue-content-item {
      display: flex;
      width: 100%;
      height: 64px;
      padding: 0 32px;
      margin-bottom: 16px;
      font-family: 'Source Han Sans SC';
      font-size: 26px;
      line-height: 64px;
      color: #ffffff;
      cursor: pointer;
      background: url('@/assets/ScreenRight/OverviewPage/disease/clueItemBg.png');
      background-size: cover;
      &.twinkle {
        background: url('@/assets/ScreenRight/OverviewPage/disease/clueItemBgActive.png') no-repeat center;
        background-size: cover;

        /* 定义动画 */
        animation: change-background 1s infinite;
      }
      &.active {
        border: 1px solid #21f0ff;
      }
    }
  }
  .disease-clue-content-empty {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 80px;
    margin-top: 20px;
    font-size: 26px;
    line-height: 80px;
    color: #ffffff;
    text-align: center;
    background: url('@/assets/ScreenRight/OverviewPage/disease/noData.png');
    background-size: cover;
  }
  .text-ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
