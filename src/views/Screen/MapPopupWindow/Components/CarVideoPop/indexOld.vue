<!--
 * @Description: 车辆视频弹框
 * @Autor: Auto
 * @Date: 2025-01-09
-->
<template>
  <div class="car-video-pop">
    <PopTitle>实时视频</PopTitle>
    <div class="video-container">
      <iframe 
        style="width: 560px; height: 310px; border: none;"
        src="https://fh.dji.com/share/live/clKbJUaw6iA" 
        allowfullscreen="true"
        allow="autoplay; fullscreen; picture-in-picture"
        title="DJI直播">
      </iframe>
    </div>
  </div>
</template>

<script setup>
  import PopTitle from '../Components/popTitle/index.vue'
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

