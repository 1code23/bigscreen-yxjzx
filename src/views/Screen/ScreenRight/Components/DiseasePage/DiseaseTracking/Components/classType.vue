<template>
  <div class="class-type-disease-tracking">
    <div class="track-item" v-for="(item, index) in list" :key="index">
      <div class="title">
        <span class="name">发现</span>
        <span class="time">{{ item.time }}</span>
      </div>
      <div class="content">
        <div class="content-item">
          <span class="name">类型</span>
          <span class="text">{{ item.type }}</span>
        </div>
        <div class="content-item">
          <span class="name">类型</span>
          <span class="text">{{ item.status }}</span>
        </div>
        <div class="content-item">
          <span class="name">类型</span>
          <span class="text">{{ item.code }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  const list = ref([
    {
      time: '2022-11-12 14:42:26',
      type: '桥面坑槽',
      status: '轻微',
      code: 'KS200'
    },
    {
      time: '2022-11-12 14:42:26',
      type: '桥面坑槽',
      status: '轻微',
      code: 'KS200'
    },
    {
      time: '2022-11-12 14:42:26',
      type: '桥面坑槽',
      status: '轻微',
      code: 'KS200'
    },
    {
      time: '2022-11-12 14:42:26',
      type: '桥面坑槽',
      status: '轻微',
      code: 'KS200'
    }
  ])
</script>

<style scoped lang="scss">
  .class-type-disease-tracking {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    color: #ffffff;
    .track-item {
      width: 50%;
      width: 404px;
      height: 220px;
      margin-top: 30px;

      // background: linear-gradient(90deg, #3f9ec7 0%, rgb(5 60 85 / 0%) 100%);
      // border: 1px solid #00f5f5;
      background: url('@/assets/ScreenRight/DiseasePage/cardItem.png') no-repeat center;
      .title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 60px;
        padding: 10px 21px 12px;
        line-height: 60px;
        .name {
          font-family: 'Source Han Sans CN';
          font-size: 40px;
          font-style: normal;
          font-weight: bold;
          color: #ffffff;
          text-align: center;
          text-transform: none;
        }
        .time {
          font-family: 'Source Han Sans CN';
          font-size: 26px;
          font-style: normal;
          font-weight: 400;
          color: #ffffff;
          text-align: center;
          text-transform: none;
        }
      }
      .content {
        display: flex;
        flex-wrap: wrap;
        .content-item {
          width: 50%;
          padding-left: 21px;
          .name {
            padding-right: 10px;
            font-family: 'Source Han Sans CN';
            font-size: 28px;
            font-style: normal;
            font-weight: bold;
            font-weight: bolder;
            line-height: 61px;
            color: #00a8ff;
            text-align: center;
            text-transform: none;
          }
          .text {
            font-family: 'Source Han Sans CN';
            font-size: 28px;
            font-style: normal;
            font-weight: 400;
            line-height: 61px;
            color: #ffffff;
            text-align: center;
            text-transform: none;
          }
        }
      }
    }
  }
</style>
