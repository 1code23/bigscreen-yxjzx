<template>
  <!-- :style="`transform:scaleX(${scale})`" -->
  <!-- overflow-x:hidden; -->
  <el-scrollbar :style="`height:240px;`">
    <!-- <div :style="`position:relative;height:100%;width:${width}px;transform:scaleX(${scale});`"> -->
    <div class="index-line" :style="`width:auto;transform:scaleX(${scale});transform-origin: top left;`">
      <div class="time-line-com-con-box" :style="`width:${width}px;`">
        <div
          ref="dragBar"
          :style="`width:${grayProcessWidth}px;`"
          class="time-line-com-con-wrap"
          @mousedown.stop="startDrag"
          @mousemove.stop="onDrag"
          @mouseenter.stop="handleMouseEnter"
          @mouseleave.stop="handleMouseLeave"
          @mouseup.stop="endDrag"
          @wheel.stop="handleWheel">
          <div :style="`width:${bgProcessWidth}px;`" class="time-line-com-con"></div>
        </div>
      </div>
      <ul class="top-line-item">
        <li
          v-for="(item, index) in topList"
          :key="index"
          :style="`left:${item.left}px;transform: scaleX(${1 / scale});transform-origin: left;`"
          @click="handleClickItem(item)"
          :title="`${item.name}（${statusList[item.timeBackStatus]}）${moment(item.time).format('YYYY-MM-DD HH:mm:ss')}`">
          <!-- <img class="img" v-if="bgProcessWidth >= item.left" src="@/assets/images/Process/selectItemTop.png" />
        <img class="img" v-else src="@/assets/images/Process/noSelectItemTop.png" /> -->
          <img class="img" :style="{top: item.inspectionMethod == 'wrj' ? '32px' : '0'}" :src="lib.utils.getAssetsFile(`images/Process/${item.inspectionMethod == 'wrj' ? 'wrj' : 'car'}${item.timeBackStatus}.png`)" />
          <!-- <span :class="`name-text ${bgProcessWidth >= item.left ? 'select' : 'no-select'}`">{{ item.name }}（{{ statusList[item.timeBackStatus] }}）</span> -->
        </li>
      </ul>
      <ul class="bottom-line-item">
        <!-- :style="`left:${item.left*scale}px;transform: scaleX(${1 / scale});transform-origin: left;`" -->
        <li
          v-for="(item, index) in bottomList"
          :key="index"
          :style="`left:${item.left}px;transform: scaleX(${1 / scale});transform-origin: left;`"
          @click="handleClickItem(item)"
          :title="`${item.name}（${statusList[item.timeBackStatus]}）${moment(item.time).format('YYYY-MM-DD HH:mm:ss')}`">
          <!-- <img class="img" v-if="bgProcessWidth >= item.left" src="@/assets/images/Process/selectItemBottom.png" />
        <img class="img" v-else src="@/assets/images/Process/noSelectItemBottom.png" /> -->
          <img class="img" :src="lib.utils.getAssetsFile(`images/Process/person${item.timeBackStatus}.png`)" />
          <!-- <span :class="`name-text ${bgProcessWidth >= item.left ? 'select' : 'no-select'}`">{{ item.name }}（{{ statusList[item.timeBackStatus] }}）</span> -->
        </li>
      </ul>
      <!-- </div> -->
    </div>
    <!-- </div> -->
  </el-scrollbar>
</template>

<script setup>
  import { reactive, ref, watch, onUnmounted } from 'vue'
  import moment from 'moment'

  import lib from '@/utils/lib'
  const props = defineProps({
    width: {
      type: Number,
      default: 1500
    },
    speedValue: {
      type: Number,
      default: 3600
    },
    taskList: {
      type: Array,
      default: () => []
    },
    queryParams: {
      type: Object,
      default: () => {}
    }
  })
  const statusList = {
    create: '创建',
    end: '结束',
    start: '开始'
  }
  // 背景条宽
  const bgProcessWidth = ref(0) // 进度条长度
  const grayProcessWidth = ref(props.width) // 灰色 背景长度
  const isClick = ref(false) // 是否已经 点击
  const AllTime = ref(86400) // 总时长多少秒
  const intervalTime = ref(null)
  const status = defineModel('status') // false 暂停 true 播放
  const nowGetTimeStart = ref(null) // 记录今天开始时间戳
  const nowGetTime = ref(null) // 进度当前时间戳

  const dragBar = ref(null)
  const getRelativePosition = (event) => {
    const rect = dragBar.value.getBoundingClientRect()
    const x = event.clientX - rect.left
    return x
  }
  // const startTime = new Date(props.queryParams.startDate).getTime()// 今天开始时间时间戳
  const handleClickItem = (item) => {
    bgProcessWidth.value = item.left
  }
  // 点击
  const startDrag = (event) => {
    isClick.value = true
    const initialX = getRelativePosition(event)
    dragBar.value.dataset.initialX = initialX
    dragBar.value.dataset.startX = bgProcessWidth.value
  }
  // 鼠标移动
  const onDrag = (event) => {
    if (isClick.value) {
      // bgProcessWidth.value = event.layerX
      bgProcessWidth.value = getRelativePosition(event) / scale.value
    }
  }
  // 鼠标在范围内 抬起
  const endDrag = (value) => {
    // bgProcessWidth.value = value.layerX
    const currentX = getRelativePosition(event)
    bgProcessWidth.value = currentX / scale.value
    // console.log(value, '7777777', currentX, currentX * scale.value, bgProcessWidth.value, scale.value)
    // bgProcessWidth.value = parseFloat(dragBar.value.dataset.startX) + (currentX - parseFloat(dragBar.value.dataset.initialX)) / scale.value
    // console.log(bgProcessWidth.value, 'AAAAAAA')

    nowGetTime.value = Math.round((bgProcessWidth.value * (AllTime.value * 1000)) / props.width) + new Date(props.queryParams.startDate).getTime()
    if (Math.round((bgProcessWidth.value * (AllTime.value * 1000)) / props.width) < AllTime.value * 1000) {
      lib.store().screen.process.nowDateTime = moment(nowGetTime.value).format('YYYY-MM-DD HH:mm:ss')
    } else {
      lib.store().screen.process.nowDateTime = `${moment(props.queryParams.startDate).format('YYYY-MM-DD')} 23:59:59`
    }

    isClick.value = false
  }
  // 鼠标进入
  const handleMouseEnter = (value) => {
    // console.log(value, '进入')
  }
  // 鼠标离开
  const handleMouseLeave = (value) => {
    isClick.value = false
  }
  const scale = ref(1)
  const handleWheel = (event) => {
    event.preventDefault()
    console.log(event, '滑动')
    if (event.deltaY > 0) {
      // 向下滚动，增加缩放比例
      scale.value += 0.1
    } else {
      // 向上滚动，减少缩放比例
      scale.value -= 0.1
    }

    // 添加边界条件，防止缩放比例过小或过大
    scale.value = Math.max(1, Math.min(scale.value, 5))
  }
  const init = () => {
    // 先清除旧的定时器，避免重复创建导致调用频率越来越快
    if (intervalTime.value) {
      clearInterval(intervalTime.value)
      intervalTime.value = null
    }
    if (bgProcessWidth.value >= props.width) {
      bgProcessWidth.value = 0 // 重新播放
    }
    // 一秒长度 = 总宽度/总秒数
    const oneSection = props.width / AllTime.value
    // 当前进度每段长度
    const TwoSection = oneSection * props.speedValue
    // 每秒更新一下长度
    intervalTime.value = setInterval(() => {
      // 记录下当前进度时间戳
      // const nowTime = new Date().getTime()

      bgProcessWidth.value += TwoSection
      if (bgProcessWidth.value >= props.width) {
        status.value = false
        bgProcessWidth.value = props.width
        clearInterval(intervalTime.value)
      }
      // 记录下当前进度时间戳
      nowGetTime.value = Math.round((bgProcessWidth.value * AllTime.value * 1000) / props.width) + new Date(props.queryParams.startDate).getTime()
      if (Math.round((bgProcessWidth.value * (AllTime.value * 1000)) / props.width) < AllTime.value * 1000) {
        lib.store().screen.process.nowDateTime = moment(nowGetTime.value).format('YYYY-MM-DD HH:mm:ss')
      } else {
        lib.store().screen.process.nowDateTime = `${moment(props.queryParams.startDate).format('YYYY-MM-DD')} 23:59:59`
      }
    }, 3000)
  }
  const topList = ref([]) // 车巡工单,无人机巡检
  const bottomList = ref([]) // 人巡检工单
  const setList = () => {
    topList.value = props.taskList.filter((item, index) => {
      const ts = moment(item.time).valueOf()
      item.left = (ts - nowGetTimeStart.value) * (grayProcessWidth.value / (AllTime.value * 1000))
      return item.inspectionMethod == 'vehicle_inspect' || item.inspectionMethod == 'vehicle_inspect_night' || item.inspectionMethod == 'wrj'
    }) // 智能巡检
    bottomList.value = props.taskList.filter((item, index) => {
      const ts = moment(item.time).valueOf()
      item.left = (ts - nowGetTimeStart.value) * (grayProcessWidth.value / (AllTime.value * 1000))
      return item.inspectionMethod == 'novehicle_inspect' || item.inspectionMethod == 'novehicle_inspect_night'
    }) // 人工巡检
  }

  watch(
    () => props.taskList,
    (value) => {
      setList()
    }
  )
  // 监听速度变化
  watch(
    () => props.speedValue,
    (value) => {
      clearInterval(intervalTime.value)
      if (status.value) {
        init()
      }
    }
  )
  // 播放状态变化
  watch(
    () => status.value,
    (value) => {
      if (value) {
        init()
      } else {
        status.value = false
        clearInterval(intervalTime.value)
      }
    },
    {
      immediate: true
    }
  )
  watch(
    () => props.queryParams.startDate,
    (value) => {
      // 选择时间变化
      if (value) {
        nowGetTimeStart.value = new Date(value).getTime()
        nowGetTime.value = new Date(value).getTime()
      }
    },
    {
      immediate: true
    }
  )
  onUnmounted(() => {
    clearInterval(intervalTime.value)
  })
</script>

<style scoped lang="scss">
  /* 定义关键帧动画 */
  .index-line {
    position: relative;

    // margin-left:0;
    right: 0;

    // display: inline-block;
    height: 28px;
    margin-top: 100px;

    // transition: transform 0.3s;

    // 文字
    .top-line-item,
    .bottom-line-item {
      position: absolute;
      top: 30px;

      // height:20px;
      // display:flex;
      li {
        position: absolute;
        display: inline-block;
        cursor: pointer;
        .name-text {
          display: inline-block;
          width: 178px;
          height: 48px;
          padding: 0 10px;
          text-align: center;
          &.no-select {
            background: url('@/assets/images/Process/noSelectText.png') no-repeat center;
          }
          &.select {
            background: url('@/assets/images/Process/selectText.png') no-repeat center;
          }
        }
        .img {
          position: absolute;
          margin-left: -50%;
          transform: translateX(-50%);
        }
      }
    }
    .top-line-item {
      top: -90px;
      li {
        .name-text {
          position: absolute;
          top: -50px;
          left: -50%;
          transform: translateX(-50%);
        }
      }
    }
    .bottom-line-item {
      bottom: 55px;
      li {
        .name-text {
          position: absolute;
          bottom: -180px;
          left: -50%;
          transform: translateX(-50%);
        }
      }
    }
    .time-line-com-con-box {
      position: relative;
      height: 26px;

      // border-radius: 50px;
      .time-line-com-con-wrap {
        position: absolute;

        // left:-15000px;
        // height:26px;
        cursor: pointer;
        background: #002643;
        border: 2px solid #00b1ff;

        // border-radius: 50px;
        .time-line-com-con {
          // width:50%;
          height: 26px;
          background: #00b1ff;

          // border-radius: 10px;
        }
      }
    }
  }
</style>
