<template>
  <div class="top-right-com">
    <div class="top-right-item">
      <!--  <img src="@/assets/ScreenTop/weather.png" /> -->
      <i :class="weatherInfo?.condCode ? 'qi-' + weatherInfo?.condCode : ''" mr-15></i>
      <span>{{ weatherInfo?.condTxt || '--' }}&ensp;{{ weatherInfo?.tmp || '--' }}℃</span>
    </div>
    <div class="top-right-item">
      <img src="@/assets/ScreenTop/temperature.png" />
      <span>湿度&ensp;{{ weatherInfo?.hum || '--' }}%</span>
    </div>
    <div class="top-right-item">
      <span>
        {{ formattedDate }}
      </span>
    </div>
    <div class="top-right-item cursor-pointer" @click="handleSetting">
      <img src="@/assets/ScreenTop/setting.png" />
    </div>
  </div>
</template>

<script setup>
  import { onMounted, onUnmounted, ref } from 'vue'
  import { removeToken } from '@/utils/auth'

  import lib from '@/utils/lib'
  import { useRouter } from 'vue-router'
  const formattedDate = ref('')
  const updatePanel = () => {
    const now = new Date()
    const month = now.getMonth() + 1 < 10 ? '0' + (now.getMonth() + 1) : now.getMonth() + 1
    const day = now.getDate() < 10 ? '0' + now.getDate() : now.getDate()
    const hours = now.getHours() < 10 ? '0' + now.getHours() : now.getHours()
    const minutes = now.getMinutes() < 10 ? '0' + now.getMinutes() : now.getMinutes()
    const seconds = now.getSeconds() < 10 ? '0' + now.getSeconds() : now.getSeconds()
    const dateTime = `${now.getFullYear()}-${month}-${day} ${hours}:${minutes}:${seconds}`
    formattedDate.value = dateTime
  }
  const ticker = ref(null)
  const weatherInfo = ref(null)
  // 获取天气情况
  const getWeatherApi = () => {
    lib.api.weatherApi.getWeather({}).then((res) => {
      if (res.success) {
        weatherInfo.value = res.result
      }
    })
  }
  onMounted(() => {
    getWeatherApi()
    updatePanel()
    ticker.value = setInterval(updatePanel, 1000)
  })
  onUnmounted(() => {
    clearInterval(ticker.value)
  })
  const handleSetting = () => {
    removeToken()
    window.location.reload()
  }
</script>

<style scoped lang="scss">
  .top-right-com {
    display: flex;
    align-items: center;
    height: 130px;
    font-family: 'Source Han Sans CN';
    font-size: 30px;
    font-style: normal;
    font-weight: 400;
    line-height: 0px;
    color: #ffffff;
    text-align: left;
    text-transform: none;
    .top-right-item {
      display: flex;
      align-items: center;
      height: 36px;
      padding: 0 30px;
      border-right: 4px solid #ffffff;
      img {
        padding-right: 15px;
      }
      &:last-child {
        border-right: none;
      }
    }
  }
</style>
