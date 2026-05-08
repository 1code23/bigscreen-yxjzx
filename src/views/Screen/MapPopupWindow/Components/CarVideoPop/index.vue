<!--
 * @Description: 车辆视频弹框
 * @Autor: Auto
 * @Date: 2025-01-09
-->
<template>
  <div class="car-video-pop">
    <PopTitle>实时视频</PopTitle>
    <div class="video-container">
      <!-- 使用接口返回的视频地址 -->
      <iframe 
        v-if="videoUrl"
        style="width: 560px; height: 310px; border: none;"
        :src="videoUrl" 
        allowfullscreen="true"
        allow="autoplay; fullscreen; picture-in-picture"
        title="DJI直播">
      </iframe>
      <!-- 之前的写死代码（已注释） -->
      <!-- <iframe 
        style="width: 560px; height: 310px; border: none;"
        src="https://fh.dji.com/share/live/clKbJUaw6iA" 
        allowfullscreen="true"
        allow="autoplay; fullscreen; picture-in-picture"
        title="DJI直播">
      </iframe> -->
      <div v-if="!videoUrl && !isLoading" style="color: #ffffff; padding: 20px;">
        暂无视频
      </div>
      <div v-if="isLoading" style="color: #ffffff; padding: 20px;">
        加载中...
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue'
  import PopTitle from '../Components/popTitle/index.vue'
  import lib from '@/utils/lib'
  import moment from 'moment'

  const props = defineProps({
    data: {
      type: Object,
      default: () => ({})
    }
  })

  const videoUrl = ref('')
  const isLoading = ref(false)

  // 获取视频地址
  const fetchVideoUrl = async () => {
    if (!props.data?.item) return
    
    isLoading.value = true
    const item = props.data.item
    
    try {
      // 先调用 bigScreenPlanById 获取 deviceCode
      let params = {}
      if (item?.plateno) {
        params = {
          carPlate: item.plateno,
          projectId: lib.store().screen.projectId
        }
      } else {
        params = {
          inspectionPlanId: item.id || '',
          startDate: lib.store().screen.process.isRecall ? `${lib.store().screen.process.dateTime} 00:00:00` : moment().format('YYYY-MM-DD 00:00:00'),
          endDate: lib.store().screen.process.isRecall ? lib.store().screen.process.nowDateTime : moment().format('YYYY-MM-DD 23:59:59')
        }
        if (item.relationType == 'qlhxjsb') {
          params.deviceCode = item.relationCode
        } else if (item.rydwk == 'rydwk') {
          params.deviceCode = item.deviceCode
        }
      }

      const res = await lib.api.overViewPageApi[item.relationType == 'qlhxjsb' ? 'inspectionPlanByDeviceCode' : 'bigScreenPlanById'](params)
      
      if (res.success && res.result?.deviceCode) {
        // 使用 deviceCode 获取视频地址
        const videoRes = await lib.api.inspectionPlanDeviceApi.queryVideoUrlByDeviceId({ code: res.result.deviceCode })
        if (videoRes.success && videoRes.result?.videourl) {
          videoUrl.value = videoRes.result.videourl
        }
      }
    } catch (error) {
      console.error('获取视频地址失败:', error)
    } finally {
      isLoading.value = false
    }
  }

  onMounted(() => {
    fetchVideoUrl()
  })
</script>

<style lang="scss" scoped>
  .car-video-pop {
    min-width: 600px;
    padding: 20px;
    background: rgb(0 34 58 / 95%);
    border: 1px solid rgb(75 230 255 / 30%);
    border-radius: 8px;
    .video-container {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 20px;
    }
  }
</style>

