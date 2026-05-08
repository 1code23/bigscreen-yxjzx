<template>
  <div class="evaluation-page-fraction">
    <img @click="handleClickImg(true)" v-if="!isShowActive" src="@/assets/ScreenMiddle/OverviewPage/FractionIcon.png" />
    <img @click="handleClickImg(false)" v-if="isShowActive" src="@/assets/ScreenMiddle/OverviewPage/FractionActiveIcon.png" />
  </div>
</template>

<script setup>
  import { onUnmounted, reactive, ref } from 'vue'

  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  const isShowActive = ref(false)
  const handleClickImg = (value) => {
    isShowActive.value = value
    if (value) {
      createPopWindow('EvaluationReportData', {
        left: '80px',
        top: '300px',
        tag: 'EvaluationReportData',
        closeFunc: () => {
          isShowActive.value = false
        }
      })
    } else {
      removeDialog('EvaluationReportData')
    }
  }
  onUnmounted(() => {
    removeDialog('EvaluationReportData')
  })
</script>

<style scoped lang="scss">
  .evaluation-page-fraction {
    position: absolute;
    top: 21px;
    left: 27px;
    cursor: pointer;
  }
</style>
