<template>
  <div class="inspection-range">
    <!-- 巡检范围 -->
    <div class="swiper emergency-pop-swiper">
      <div class="swiper-wrapper">
        <div class="swiper-slide" v-for="(item, index) in Math.ceil(listValue.length / 2)" :key="item">
          <div
            :class="`slide-con ${activeIndex == index * 2 ? 'active' : ''}`"
            v-if="listValue[index * 2]"
            @click="handleActive(listValue[index * 2], index * 2)">
            <div class="name">
              <img class="icon" :src="lib.utils.getAssetsFile(`ScreenLeft/Components/OverviewPage/${getIconName(listValue[index * 2]?.inspectionType)}.png`)" />
              {{ listValue[index * 2]?.inspectionTypeName }}
            </div>
            <div class="title">里程</div>
            <div class="con-body">
              <div class="num">{{ listValue[index * 2]?.value || '--' }}</div>
              <!-- <div class="unit">{{ listValue[index * 2]?.unit }}</div> -->
            </div>
            <div class="title">巡检频次</div>
            <div class="con-body">
              <!-- <div class="num">{{ listValue[index * 2]?.frequencyNum }}{{ listValue[index * 2]?.frequencyUnit }}</div> -->
              <!-- <div class="num" v-if="listValue[index * 2]?.inspectionTypeName=='道路'&&lib.store().screen.projectId==132">1天</div> 
              <div class="num" v-else>{{ formatInspectionCount(listValue[index * 2]?.inspectionCount) }}</div> -->
              <!-- <div class="num">{{ formatInspectionCount(listValue[index * 2]?.inspectionCount) }}</div>
              <div class="unit">/天</div> -->
              <div class="num">{{ listValue[index * 2]?.inspectionCount }}</div>
            </div>
          </div>
          <div
            :class="`slide-con ${activeIndex == index * 2 + 1 ? 'active' : ''}`"
            v-if="listValue[index * 2 + 1]"
            @click="handleActive(listValue[index * 2 + 1], index * 2 + 1)">
            <div class="name">
              <img class="icon" :src="lib.utils.getAssetsFile(`ScreenLeft/Components/OverviewPage/${getIconName(listValue[index * 2 + 1]?.inspectionType)}.png`)" />
              {{ listValue[index * 2 + 1]?.inspectionTypeName }}
            </div>
            <div class="title">里程</div>
            <div class="con-body">
              <div class="num">{{ listValue[index * 2 + 1]?.value || '--' }}</div>
              <!-- <div class="unit">{{ listValue[index * 2 + 1]?.unit }}</div> -->
            </div>
            <div class="title">巡检频次</div>
            <div class="con-body">
              <!-- <div class="num">{{ listValue[index * 2 + 1]?.frequencyNum }}{{ listValue[index * 2 + 1]?.frequencyUnit }}</div> -->
              <!-- <div class="num" v-if="listValue[index * 2 + 1]?.inspectionTypeName=='道路'&&lib.store().screen.projectId==132">1天</div> 
              <div class="num" v-else>{{ formatInspectionCount(listValue[index * 2 + 1]?.inspectionCount) }}</div> -->
              <!-- <div class="num">{{ formatInspectionCount(listValue[index * 2 + 1]?.inspectionCount) }}</div>
              <div class="unit">/天</div> -->
              <div class="num">{{ listValue[index * 2 + 1]?.inspectionCount }}</div>
            </div>
          </div>
        </div>
      </div>
      <!-- <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div> -->
      <!-- 分页器 -->
      <div class="swiper-pagination swiper-pagination-yyylpop"></div>
    </div>
  </div>
</template>

<script setup>
  import 'swiper/css/swiper.min.css'
  import lib from '@/utils/lib'
  import moment from 'moment'
  import { removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  import Swiper from 'swiper'
  const mySwiper = ref(null)
  const activeIndex = ref(-1)
  const listValue = ref([])
  const listRange = ref([
    {
      name: '市政',
      title: '道路里程',
      icon: 'sz',
      code: 'sz',
      num: 55.68,
      unit: 'KM',
      frequencyNum: 3,
      frequencyUnit: '天'
    },
    {
      name: '绿化',
      title: '绿化面积',
      icon: 'lh',
      code: 'lh',
      num: 50.1,
      unit: '万㎡',
      frequencyNum: 1,
      frequencyUnit: '天'
    },
    {
      name: '环卫',
      title: '道路里程',
      icon: 'hw',
      code: 'hw',
      num: 52.116,
      unit: 'KM',
      frequencyNum: 1,
      frequencyUnit: '天'
    },
    {
      name: '排水',
      title: '管道程度',
      icon: 'ps',
      code: 'ps',
      num: 138,
      unit: 'KM',
      frequencyNum: 1,
      frequencyUnit: '天'
    }
  ])
  const listRange103 = ref([
    {
      name: '市政',
      title: '道路里程',
      icon: 'sz',
      code: 'sz',
      num: 113,
      unit: 'KM',
      frequencyNum: 1,
      frequencyUnit: '天'
    },
    {
      name: '绿化',
      title: '绿化面积',
      icon: 'lh',
      code: 'lh',
      num: '-',
      unit: '万㎡',
      frequencyNum: '-',
      frequencyUnit: '天'
    },
    {
      name: '环卫',
      title: '道路里程',
      icon: 'hw',
      code: 'hw',
      num: '-',
      unit: 'KM',
      frequencyNum: '-',
      frequencyUnit: '天'
    },
    {
      name: '排水',
      title: '管道程度',
      icon: 'ps',
      code: 'ps',
      num: '-',
      unit: 'KM',
      frequencyNum: '-',
      frequencyUnit: '天'
    }
  ])
  const swiperInit = () => {
    // 如果已经初始化过，先销毁
    if (mySwiper.value) {
      mySwiper.value.destroy(true, true)
      mySwiper.value = null
    }
    nextTick(() => {
      mySwiper.value = new Swiper('.emergency-pop-swiper', {
        slidesPerView: 1,
        spaceBetween: 0,
        loop: false, // 循环模式选项
        autoplay: false,
        // autoplay: {
        //   delay: 3000,
        //   reverseDirection: false,
        //   disableOnInteraction: false
        // },
        // 分页器
        pagination: {
          el: '.swiper-pagination-yyylpop',
          clickable: true
        },
        // pagination: '.swiper-pagination-yyylpop',
        // 前进后退按钮
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev'
        }
        // 如果需要滚动条
        // scrollbar: {
        //   el: '.swiper-scrollbar'
        // }
      })
    })
  }
  const handleActive = (item, index) => {
    removeDialog('LuGeDetail') // 关闭路格详情
    if (activeIndex.value == index) {
      lib.store().storeScreenOverView.scopeOfInspection = null // 巡检范围选中项清空
      hiddenPoint(true)
      activeIndex.value = -1
      return
    }
    lib.store().storeScreenOverView.scopeOfInspection = false // 巡检范围选中项清空
    nextTick(() => {
      hiddenPoint(false)
      activeIndex.value = index
      lib.store().storeScreenOverView.scopeOfInspection = item // 巡检范围选中项
      // lib.bmap.setLineColor('ProjectLine')
    })
  }
  const hiddenPoint = (state) => {
    lib.store().storeScreenOverView.allPagePointVisible = state
    // 今日病害撒点
    lib.bmap.isShowLayer('diseasePointOverView', state)
    // 设备撒点
    lib.bmap.isShowLayer('carPoint', state) // 设备车辆
    lib.bmap.isShowLayer('PersonPoint', state) // 设备人员
  }
  // 根据 inspectionType 获取图标名称
  const getIconName = (inspectionType) => {
    // 映射 inspectionType 到图标文件名
    const iconMap = {
      'novehicle_inspect': 'hw', // 非机动车，使用环卫图标作为默认
      'vehicle_inspect': 'hw',   // 机动车，使用环卫图标作为默认
      'night_inspect': 'hw'      // 夜间巡检，使用环卫图标作为默认
    }
    return iconMap[inspectionType] || 'hw'
  }
  
  // 格式化 inspectionCount，处理 "null/null" 的情况
  const formatInspectionCount = (inspectionCount) => {
    if (!inspectionCount || inspectionCount === 'null/null' || inspectionCount === 'null') {
      return '--'
    }
    // 如果包含 "/"，取前面的部分
    if (inspectionCount.includes('/')) {
      const parts = inspectionCount.split('/')
      return parts[0] === 'null' ? '--' : parts[0]
    }
    return inspectionCount
  }
  
  const getListApi = () => {
    lib.api.overViewPageApi
      .inspectionScope({
        startDate: moment().startOf('day').format('YYYY-MM-DD 00:00:00'),
        endDate: moment().startOf('day').format('YYYY-MM-DD 23:59:59'),
        projectId: lib.store().screen.projectId
      })
      .then((res) => {
        if (res.success) {
          // 接口返回的是数组，直接使用
          listValue.value = res.result || []
          // 数据更新后，更新 swiper
          nextTick(() => {
            if (mySwiper.value) {
              mySwiper.value.update()
            }
          })
        }
      })
  }
  onMounted(() => {
    swiperInit()
  })
  onUnmounted(() => {
    lib.store().storeScreenOverView.scopeOfInspection = null
    removeDialog('LuGeDetail') // 关闭路格详情

    hiddenPoint(true) // 隐藏的点显示出来
  })
  watch(
    () => lib.store().screen.projectId,
    (value) => {
      getListApi()
      // if (value == '103') {
      //   // 临港项目
      //   listValue.value = listRange103.value
      // } else {
      //   listValue.value = listRange.value
      // }
    },
    {
      immediate: true
    }
  )
  // 监听 listValue 变化，更新 swiper
  watch(
    () => listValue.value,
    () => {
      nextTick(() => {
        if (mySwiper.value) {
          mySwiper.value.update()
          // 如果数据变化导致页数变化，重新初始化 swiper
          if (listValue.value.length > 0) {
            mySwiper.value.updateSlides()
          }
        } else if (listValue.value.length > 0) {
          // 如果 swiper 还没初始化但数据已经加载，初始化 swiper
          swiperInit()
        }
      })
    },
    {
      deep: true
    }
  )
</script>
<style lang="scss">
  .swiper-pagination-yyylpop {
    .swiper-pagination-bullet {
      width: 19px;
      height: 19px;
      background: #1183e8;
      border-radius: 50%;
    }
  }
</style>
<style scoped lang="scss">
  .inspection-range {
    color: #ffffff;
    .emergency-pop-swiper {
      position: relative;
      height: 450px;
      margin-top: 0.625rem;
      overflow: hidden;
      .swiper-wrapper {
        // height: 100%;
        white-space: nowrap;
        .swiper-slide {
          display: inline-block;
          height: 100%;
          padding-left: 55px;
          margin: auto;
          text-align: center;
          text-align: left;
          white-space: nowrap;
          .slide-con {
            display: inline-block;
            width: 347px;

            // height: 559px;
            height: 400px;
            text-align: center;
            cursor: pointer;
            background: url('@/assets/ScreenLeft/Components/OverviewPage/inspectionRangeBg.png') no-repeat center;
            border-radius: 20px;
            &.active {
              border: 1px solid #00f6ff;
            }
            &:nth-child(2) {
              margin-left: 29px;
            }
            .name {
              font-family: PangMenZhengDao;
              font-size: 43px;
              font-style: normal;
              font-weight: 400;
              line-height: 67px;
              color: #ffffff;
              text-align: left;
              text-align: center;
              text-transform: none;
            }
            .title {
              width: 299px;
              height: 52px;
              margin: 5px auto;

              // margin-top: 25px;
              font-family: 'Source Han Sans CN', 'Source Han Sans CN';
              font-size: 30px;
              font-style: normal;
              font-weight: bold;
              line-height: 59px;
              color: #ffffff;
              text-transform: none;
              background: linear-gradient(270deg, rgb(12 108 181 / 0%) 0%, rgb(16 120 199 / 64%) 45%, rgb(16 121 201 / 64%) 58%, rgb(12 109 182 / 0%) 100%);
              border-radius: 0;
            }
            .con-body {
              width: 259px;
              height: 101px;
              margin: auto;

              // margin-top: 40px;
              white-space: wrap;
              background: url('@/assets/ScreenLeft/Components/OverviewPage/numberBg.png') no-repeat center;
              .num {
                display: inline-block;

                // margin-top: -30px;
                font-family: PangMenZhengDao;
                font-size: 47px;
                font-style: normal;
                font-weight: 400;
                color: #00f6ff;

                // line-height: 116px;
                text-align: left;
                text-transform: none;
              }
              .unit {
                display: inline-block;
                font-family: 'Source Han Sans CN', 'Source Han Sans CN';
                font-size: 37px;
                font-style: normal;
                font-weight: 500;
                color: #ffffff;

                // line-height: 95px;
                text-align: left;
                text-transform: none;
              }
            }
          }
        }
      }

      // .swiper-button-prev,
      // .swiper-button-next {
      //   position: absolute;
      //   top: 50%;
      //   width: 35px;
      //   height: 165px;
      //   transform: translateY(-50%);
      // }
      // .swiper-button-prev {
      //   left: 0;
      //   background: url('@/assets/ScreenLeft/Components/OverviewPage/leftArrow.png') no-repeat center;
      // }
      // .swiper-button-next {
      //   right: 0;
      //   background: url('@/assets/ScreenLeft/Components/OverviewPage/rightArrow.png') no-repeat center;
      // }
    }
  }
</style>
