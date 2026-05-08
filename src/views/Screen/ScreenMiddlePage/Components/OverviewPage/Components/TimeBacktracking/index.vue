<!-- 时空回溯 -->
<template>
  <div class="time-backtracking">
    <div class="top-time">
      <!-- <el-button class="btn" @click="handleClick" type="primary">时空回溯</el-button> -->
      <div :class="`button ${isShowTime ? 'select' : 'noSelect'}`" @click="handleClick">时空回溯</div>
      <span class="right-time">
        <span class="select-time">
          {{ dateTime }}
        </span>
        <span class="closeIcon" @click="handleClear">
          <el-icon v-show="dateTime"><CloseBold /></el-icon>
        </span>
      </span>
    </div>
    <div class="bottom-time" v-if="isShowTime">
      <DatePicker v-model="dateTime" @change="handleChangeTime" :clearable="false"></DatePicker>
    </div>
    <!-- v-if="dateTime" :date-time="dateTime" -->
    <TimeLine v-if="dateTime" :date-time="dateTime"></TimeLine>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'

  import DatePicker from '@/components/DatePicker/index.vue'
  import TimeLine from '@/components/TimeLine/index.vue'

  import lib from '@/utils/lib'
  const dateTime = ref(null)
  const isShowTime = ref(false)
  // 时空回溯 查看
  const handleClick = () => {
    isShowTime.value = !isShowTime.value
    dateTime.value = null
    lib.store().screen.process.nowDateTime = null
    lib.store().screen.process.status = false
  }
  // 清除
  const handleClear = () => {
    dateTime.value = null
    isShowTime.value = true
    lib.store().screen.process.nowDateTime = null
    lib.store().screen.process.status = false
    lib.store().screen.process.isRecall = false
  }
  // 选择时间
  const handleChangeTime = (value) => {
    if (value) {
      isShowTime.value = false
    }
  }
  watch(
    () => dateTime.value,
    (value) => {
      lib.store().screen.process.dateTime = value
    }
  )
  watch(
    () => lib.store().screen.process.dateTime,
    (value) => {
      if (!value) {
        dateTime.value = value
      }
    }
  )
</script>

<style scoped lang="scss">
  .time-backtracking {
    position: absolute;
    .top-time {
      .button {
        display: inline-block;
        width: 188px;
        height: 72px;
        margin-left: 80px;
        font-size: 28px;
        line-height: 72px;
        color: #ffffff;
        text-align: center;
        cursor: pointer;
        &.noSelect {
          background: url('@/assets/images/Process/noSelectBtn.png') no-repeat center;
        }
        &.select {
          background: url('@/assets/images/Process/selectBtn.png') no-repeat center;
        }
      }
      .right-time {
        padding-left: 30px;
        font-size: 30px;
        color: #ffffff;
        .select-time,
        .closeIcon {
          display: inline-block;
          vertical-align: middle;
        }
        .closeIcon {
          margin-left: 20px;
          font-size: 36px;
          cursor: pointer;
        }
      }
    }
    .bottom-time {
      position: absolute;
      display: flex;
      margin-top: 20px;
      font-size: 24px;
      color: #ffffff;
    }
  }
</style>
