<template>
  <div class="legend-range-evaluate-page">
    <ul>
      <li v-for="(item, index) in legendList" :key="index" class="flex items-center">
        <span class="name">{{ item.name }}</span>
        <span class="right">
          <span :style="`background-color:${item.color}`" class="colorBg"></span>
          <!-- <span class="text">{{ item.text }}</span> -->
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup>
  import { ref } from 'vue'

  import lib from '@/utils/lib'
  const legendList = ref([])

  watch(
    () => lib.store().screen.selectedRoadType,
    (val) => {
      if (val === 'highway') {
        legendList.value = [
          {
            name: '优',
            color: '#04D87C',
            text: 'PQI[85-100]'
          },
          {
            name: '良',
            color: '#038DF6',
            text: 'PQI[70-85]'
          },
          {
            name: '中',
            color: '#8D90FF',
            text: 'PQI[60-70]'
          },
          {
            name: '次',
            color: '#E8F0C0',
            text: 'PQI[0-60]'
          },
          {
            name: '差',
            color: 'red',
            text: 'PQI[0-60]'
          }
        ]
      } else {
        legendList.value = [
          {
            name: '优',
            color: '#04D87C',
            text: 'PQI[85-100]'
          },
          {
            name: '良',
            color: '#038DF6',
            text: 'PQI[70-85]'
          },
          {
            name: '合格',
            color: '#8D90FF',
            text: 'PQI[60-70]'
          },
          {
            name: '不合格',
            color: '#E8F0C0',
            text: 'PQI[0-60]'
          }
        ]
      }
    },
    {
      immediate: true
    }
  )
</script>

<style scoped lang="scss">
  .legend-range-evaluate-page {
    // width: 222px;
    width: 300px;
    height: 352px;
    color: #ffffff;
    background: rgb(4 27 42 / 50%);
    border: 5px solid rgb(11 96 145 / 50%);
    border-radius: 10px;
    ul {
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      height: 100%;
      padding: 20px;
      li {
        display: flex;
        padding-top: 10px;
        .name {
          width: 110px;
          padding-right: 20px;
          font-size: 28px;
          text-align: center;
        }
        .right {
          .colorBg {
            display: block;
            width: 130px;
            height: 30px;
          }
          .text {
            display: inline-block;
            padding-top: 5px;
            font-size: 23px;
          }
        }
      }
    }
  }
</style>
