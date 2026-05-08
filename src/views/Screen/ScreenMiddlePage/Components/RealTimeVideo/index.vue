<!-- 实时视频 -->
<template>
  <div class="real-time-video">
    <!-- 标题与展开按钮 -->
    <div :class="`title-top ${isPanelOpen ? 'visible' : 'hidden'}`">{{ videoTitle }}</div>
    <div class="title-top-right" @click="togglePanel">
      <img src="@/assets/ScreenMiddlePage/realTimeVideoCar.png" alt="" />
    </div>

    <!-- 车辆列表: 仅在面板展开时显示 -->
    <ul v-if="isPanelOpen && !isRecall" :class="`ul ${isPanelOpen ? 'visible' : 'hidden'}`">
      <template v-if="carList.length > 0">
        <li
          v-for="car in carList"
          :key="car.id"
          :class="{ active: car.isActive, offline: car.isOffline }"
          @click="selectCar(car)"
        >
          {{ car.carPlate }}
        </li>
      </template>
    </ul>

    <!-- 视频显示区域 -->
    <div v-if="shouldShowRealtimeVideo || shouldShowRecallVideo" :class="`video ${isPanelOpen ? 'visible' : 'hidden'}`">
      <!-- 实时视频 -->
      <VideoCom 
        v-if="shouldShowRealtimeVideo" 
        :key="'video-' + activeCar?.id" 
        :video-url="realtimeVideoUrl" 
        div-id="car-video" 
        width="100%" 
        height="100%"
        autoplay
      />
      
      <!-- 回溯视频 -->
      <!-- <videoPlay 
        v-if="shouldShowRecallVideo" 
        src="/bigscreen-yxjzx-view/video.mp4" 
        width="600px" 
        height="347px" 
        auto-play 
        muted 
        control 
      /> -->
      <videoPlay 
        v-if="shouldShowRecallVideo" 
        src="/bigscreen-yxjzx-view/video.mp4" 
        width="570px" 
        height="317px" 
        auto-play 
        muted 
        control 
      />
      <!-- <videoPlay 
        v-if="shouldShowRecallVideo" 
        src="/bigscreen-mhyxj-view-temp/video.mp4" 
        width="570px" 
        height="317px" 
        auto-play 
        muted 
        control 
      /> -->
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import VideoCom from '@/components/Video/index.vue'
import { videoPlay } from 'vue3-video-play'
import lib from '@/utils/lib'

// 核心状态
const isPanelOpen = ref(false) // 面板展开状态
const isLoading = ref(false) // 是否正在加载视频
const carList = ref([]) // 车辆列表
const activeCar = ref(null) // 当前选中的车辆
const realtimeVideoUrl = ref('') // 实时视频地址 

// 计算属性
const isRecall = computed(() => lib.store().screen.process.isRecall)
const videoTitle = computed(() => isRecall.value ? '回溯视频' : '实时视频')
const shouldShowRealtimeVideo = computed(() => !isRecall.value && isPanelOpen.value && !!activeCar.value)
const shouldShowRecallVideo = computed(() => isRecall.value && isPanelOpen.value && !isLoading.value)

// 面板展开收起
function togglePanel() {
  isPanelOpen.value = !isPanelOpen.value
  if (!isPanelOpen.value) {
    activeCar.value = null
    carList.value = []
    realtimeVideoUrl.value = ''
  }
}

// 获取车辆列表及状态
async function fetchCarData() {
  if (isLoading.value || !lib.store().screen.projectId) return
  
  isLoading.value = true
  carList.value = []
  activeCar.value = null

  try {
    const res = await lib.api.inspectionPlanDeviceApi.queryCarVideoList({ 
      projectIdList: [lib.store().screen.projectId],
      deviceType: 'qlhxjsb'
    })

    if (res.success && res.result.length > 0) {
      carList.value = await Promise.all(res.result.map(async car => {
        let isOffline = false
        if (!isRecall.value) {
          try {
            const videoRes = await lib.api.inspectionPlanDeviceApi.queryVideoUrlByDeviceId({ code: car.code })
            isOffline = !(videoRes.success && videoRes.result.videourl)
          } catch {
            isOffline = true
          }
        }
        return { ...car, isActive: false, isOffline }
      }))
    }
    // 造 8 条在线车辆（仅前端展示用）
    // const mockCars = Array.from({ length: 8 }).map((_, index) => ({
    //   id: `mock-car-${index + 1}`,
    //   carPlate: `测试车辆${index + 1}`,
    //   code: `mock-code-${index + 1}`,
    //   isActive: false,
    //   isOffline: false
    // }))
    // carList.value = mockCars
  } catch (error) {
    console.error('获取车辆列表失败:', error)
  } finally {
    isLoading.value = false
  }
}

async function selectCar(car) {
  if (car.isOffline) return;
  if (activeCar.value?.id === car.id && !isRecall.value) return;

  // 更新激活状态
  carList.value.forEach(c => (c.isActive = c.id === car.id));
  activeCar.value = car;

  if (!isRecall.value) {
    try {
      // 先清空URL确保组件重新创建
      realtimeVideoUrl.value = '';
      await nextTick();
      
      // 获取新URL
      const res = await lib.api.inspectionPlanDeviceApi.queryVideoUrlByDeviceId({ code: car.code });
      if (res.success && res.result.videourl) {
        realtimeVideoUrl.value = res.result.videourl;
      }
    } catch (error) {
      console.error('获取视频URL失败:', error);
    }
  }
}


// 添加面板展开时的处理
watch(isPanelOpen, async (isOpen) => {
  if (isOpen) {
    await fetchCarData();
    // 如果已有选中的车，重新加载视频
    if (activeCar.value && !isRecall.value) {
      await selectCar(activeCar.value);
    }
  }
});

watch([() => lib.store().screen.projectId, isRecall], () => {
  isPanelOpen.value = false
  activeCar.value = null
  carList.value = []
  realtimeVideoUrl.value = ''
}, { immediate: true })
</script>

<style scoped lang="scss">
.real-time-video {
  position: absolute;
  top: 32px;
  right: 23px;
  color: #ffffff;
  .title-top {
    width: 263px;
    height: 62px;
    padding-left: 28px;
    font-family: 'Source Han Sans CN';
    font-size: 32px;
    font-style: normal;
    font-weight: 400;
    line-height: 62px;
    color: #ffffff;
    text-align: left;
    background: url('@/assets/ScreenMiddlePage/realTimeVideoBg.png') no-repeat center;
    &.hidden {
      display: none;
    }
  }
  .title-top-right {
    position: absolute;
    top: 0;
    right: 0;
    width: 88px;
    height: 68px;
    line-height: 88px;
    text-align: center;
    cursor: pointer;
    background: url('@/assets/ScreenMiddlePage/realTimeVideoBgRight.png') no-repeat center;
  }
  .ul {
    max-height: 4 * 60px; // 单条 60px，高度最多展示 4 条
    padding-right: 6px; // 给滚动条留一点空间
    margin: 0;
    overflow-y: auto;

    // 自定义滚动条样式（仅影响本组件）
    &::-webkit-scrollbar {
      width: 6px;
    }
    &::-webkit-scrollbar-track {
      background: transparent;
    }
    &::-webkit-scrollbar-thumb {
      background: linear-gradient(180deg, rgb(0 181 217 / 80%), rgb(0 255 255 / 30%));
      border-radius: 3px;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: linear-gradient(180deg, rgb(0 181 217 / 100%), rgb(0 255 255 / 50%));
    }
    li {
      width: 280px;
      height: 60px;
      margin-top: 9px;
      font-family: 'Source Han Sans CN';
      font-size: 28px;
      font-style: normal;
      font-weight: bold;
      line-height: 60px;
      color: #ffffff;
      text-align: center;
      cursor: pointer;
      background: url('@/assets/ScreenMiddlePage/realTimeVideoItemBg.png') no-repeat center;
      background-size: 100% 100%;
      &.active {
        border: 1px solid #00b5d9;
      }
      &.offline {
        color: #999999;
        cursor: not-allowed;
        opacity: 0.5;
      }
    }
    &.hidden {
      display: none;
    }
  }
  .video {
    position: absolute;
    top: 0;
    left: -800px;
    width: 600px;
    height: 347px;
    padding: 15px;
    text-align: center;
    background: url('@/assets/ScreenMiddlePage/realVideoBg.png') no-repeat center;
    &.hidden {
      display: none;
    }
  }
}
</style>