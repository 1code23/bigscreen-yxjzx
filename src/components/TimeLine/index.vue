<template>
  <div class="time-line-com">
    <div class="tools">
      <!-- <el-button type="primary" @click="handelStartPause">{{ status?'暂停':'播放' }}</el-button> -->
      <span :class="`button-play-pause ${status ? 'play' : 'pause'}`" @click="handelStartPause"></span>
      <SelectList :option-list="optionList" width="130px" v-model:value="speedValue" :clearable="false" />
    </div>

    <IndexLine v-model:status="status" :task-list="taskList" :query-params="queryParams" :speed-value="speedValue"></IndexLine>
  </div>
</template>

<script setup>
  import { reactive, ref, watch, onMounted, onUnmounted } from 'vue'

  import IndexLine from './indexLine.vue'
  import SelectList from '@/components/SelectList/index.vue'

  import lib from '@/utils/lib'
  const props = defineProps({
    dateTime: {
      type: String,
      default: ''
    }
  })
  const speedValue = ref(1)
  const status = ref(false) // false 暂停 true 播放
  const optionList = ref([
    {
      label: 'X1',
      value: 1
    },
    {
      label: 'X10',
      value: 10
    },
    {
      label: 'X30',
      value: 30
    },
    {
      label: 'X60',
      value: 60
    }
    // {
    //   label: '分',
    //   value: 60
    // },
    // {
    //   label: '时',
    //   value: 3600
    // }
  ])
  const taskList = ref([])
  const queryParams = reactive({
    // startDate: '2024-10-20 00:00:00',
    // endDate: '2024-10-20 23:59:59',
    // professionType: 'sz',
    startDate: `${props.dateTime} 00:00:00`,
    endDate: `${props.dateTime} 23:59:59`,
    professionType: lib.store().screen.process.professionType,
    projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : []
  })
  const getListApi = () => {
    lib.api.overViewPageApi.inspectionPlanTimeBack(queryParams).then((res) => {
      if (res.success) {
        taskList.value = res.result
      }
    })
  }
  const handelStartPause = () => {
    status.value = !status.value

    lib.store().screen.process.status = status.value
  }
  watch(
    () => props.dateTime,
    (value) => {
      queryParams.startDate = `${props.dateTime} 00:00:00`
      queryParams.endDate = `${props.dateTime} 23:59:59`
      getListApi()
    }
  )
  watch(
    () => [lib.store().screen.projectId, lib.store().screen.process.professionType],
    (value) => {
      queryParams.projectIdList = value[0] ? [value[0]] : []
      queryParams.professionType = value[1]
      getListApi()
    },
    {
      immediate: true
    }
  )

  // #region 时间轴相关
  // watch(() => lib.store().screen.process.nowDateTime && lib.store().screen.process.status, (value) => {
  //   if (value) {
  //     lib.store().screen.process.isRecall = true
  //   }
  // })
  watch(
    () => lib.store().screen.process.dateTime,
    (value) => {
      if (!value) {
        // 清空了回溯时间
        lib.store().screen.process.isRecall = false
      } else {
        // lib.store().screen.process.nowDateTime = `${props.dateTime} 23:59:59`
        lib.store().screen.process.nowDateTime = `${props.dateTime} 00:00:00`
        lib.store().screen.process.isRecall = true
      }
    },
    {
      immediate: true
    }
  )
  onUnmounted(() => {
    lib.store().screen.process.isRecall = false
  })
  onMounted(() => {})
  // #endregion 时间轴相关
</script>

<style scoped lang="scss">
  .time-line-com {
    position: absolute;
    top: 1500px;
    left: 30px;
    display: flex;
    align-items: center;
    width: 1730px;
    height: 100px;
    color: #ffffff;
    z-index: 10000;
    > div {
      display: inline-block;
      &.tools {
        display: flex;
        justify-content: space-around;
        width: 220px;
        .button-play-pause {
          display: inline-block;
          width: 76px;
          height: 52px;
          cursor: pointer;
          &.play {
            background: url('@/assets/images/Process/playIcon.png') no-repeat center;
          }
          &.pause {
            background: url('@/assets/images/Process/pauseIcon.png') no-repeat center;
          }
        }
      }

      // &.time-line-com-con-box {
      //   position: relative;
      // }
    }
  }
</style>
