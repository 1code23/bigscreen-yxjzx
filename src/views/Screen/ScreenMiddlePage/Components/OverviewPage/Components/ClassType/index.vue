<template>
  <div class="class-type-overview-page">
    <ul>
      <!-- :class="item.isActive ? 'active' : ''" -->
      <!-- @click="handleClick(item, index)" -->
      <li v-for="(item, index) in legendList" :key="index">
        <div class="img">
          <!-- <img :src="getAssetsFile(`ScreenMiddle/OverviewPage/ClassTypeIcon${item.icon}.png`)" /> -->
          <img :style="{marginTop: index == 'wrj' ? '20px' : '0'}" :src="getAssetsFile(`ScreenMiddle/OverviewPage/${index}.png`)" />
        </div>

        <div class="li-right">
          <div class="top-text">
            <span class="num">
              {{ item.count }}
            </span>
            {{ item.unit }}
          </div>
          <div class="name">{{ item.name }}</div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
  import { onMounted, onUnmounted, ref, computed, watch } from 'vue'
  import moment from 'moment'

  import { clearEquipmentPoint, intervalEquipment5000, pauseIntervalEquipment5000, useOverView } from '@/hooks/useOverView.js'
  import { getAssetsFile } from '@/utils/index.js'
  import lib from '@/utils/lib'
  // const { clearEquipmentPoint, intervalEquipment5000, pauseIntervalEquipment5000 } = useOverView()
  // const codeList
  const legendList = ref({}) // 设备图例列表
  const ulList = ref([
    {
      name: '巡检车辆',
      icon: '1',
      num: 1,
      unit: '台',
      isActive: true
    },
    {
      name: '巡检设备',
      icon: '2',
      num: 1,
      unit: '台'
    },
    {
      name: '巡检人员',
      icon: '3',
      num: computed(() => (lib.store().screen.projectId == 103 ? 2 : 5)),
      unit: '人',
      isActive: true
    },
    {
      name: '工程师',
      icon: '4',
      num: 1,
      unit: '人'
    }
  ])
  const handleClick = (item, index) => {
    item.isActive = !item.isActive
    if (item.name == '巡检车辆') {
      if (item.isActive) {
        setCarPoint()
      } else {
        clearCarPoint()
      }
    }
    if (item.name == '巡检人员') {
      if (item.isActive) {
        setPersonList()
      } else {
        clearPersonPoint()
      }
    }
  }
  const intervalTimeCar = ref(null)
  const intervalTimePerson = ref(null)
  const clearIntervalCar = () => {
    clearInterval(intervalTimeCar.value)
    intervalTimeCar.value = null
  }
  const clearIntervalPerson = () => {
    clearInterval(intervalTimePerson.value)
    intervalTimePerson.value = null
  }

  // 获取图例列表
  const getLegentListApi = () => {
    lib.api.overViewPageApi
      .statisticsCard({
        projectId: lib.store().screen.projectId,
        startDate: lib.store().screen.process.isRecall ? `${lib.store().screen.process.dateTime} 00:00:00` : moment().format('YYYY-MM-DD 00:00:00'),
        endDate: lib.store().screen.process.isRecall ? lib.store().screen.process.nowDateTime : moment().format('YYYY-MM-DD 23:59:59')
      })
      .then((res) => {
        if (res.success) {
          legendList.value = res.result
          // if(lib.store().screen.projectId == 142){
          //   const projectPalne = {
          //     name: '无人机',
          //     icon: '5',
          //     count: 1,
          //     unit: '架',
          //   }
          //   // 重新构建对象，确保 project_palne 排在第一个
          //   const newLegendList = { project_palne: projectPalne }
          //   // 将其他属性添加到新对象中
          //   Object.keys(legendList.value).forEach(key => {
          //     if (key !== 'project_palne') {
          //       newLegendList[key] = legendList.value[key]
          //     }
          //   })
          //   legendList.value = newLegendList
          // }
        }
      })
  }
  watch(
    () => lib.store().screen.projectId,
    () => {
      pauseIntervalEquipment5000()
      intervalEquipment5000()
      getLegentListApi()
    },
    {
      immediate: true
    }
  )
  watch(
    () => lib.store().screen.process.nowDateTime,
    (value) => {
      getLegentListApi()
    }
  )
  onUnmounted(() => {
    pauseIntervalEquipment5000()
    clearEquipmentPoint()
  })
</script>

<style scoped lang="scss">
  .class-type-overview-page {
    position: absolute;
    right: 0;

    // top: 1480px;
    bottom: -1950px;
    width: 294px;

    // height: 443px;
    height: auto;
    color: #ffffff;
    background: url('@/assets/ScreenMiddle/OverviewPage/classTypeBg.png') no-repeat center;
    background-size: 100% 100%;
    border-radius: 5px;
    ul {
      padding: 21px 0;
      li {
        display: flex;
        height: 99px;
        padding: 15px 0 0 40px;
        cursor: pointer;
        &.active {
          background: linear-gradient(90deg, rgb(7 150 245 / 0%) 0%, rgb(75 224 255 / 32%) 50%, rgb(7 150 245 / 0%) 100%);
          border-radius: 0;
        }
        .img {
          display: inline-block;
          width: 66px;
        }
        .li-right {
          padding-left: 34px;
          .top-text {
            font-family: PangMenZhengDao;
            font-size: 26px;
            font-style: normal;
            font-weight: 400;
            line-height: 32px;
            color: #ffffff;
            text-align: center;
            text-transform: none;
            .num {
              font-family: PangMenZhengDao;
              font-size: 32px;
              font-style: normal;
              font-weight: 400;
              color: #2ddbff;
              text-align: left;
              text-transform: none;
            }
          }
          .name {
            font-family: 'Alibaba PuHuiTi';
            font-size: 28px;
            font-style: normal;
            font-weight: 400;
            line-height: 33px;
            color: #ffffff;
            text-align: left;
            text-transform: none;
          }
        }
      }
    }
  }
</style>
