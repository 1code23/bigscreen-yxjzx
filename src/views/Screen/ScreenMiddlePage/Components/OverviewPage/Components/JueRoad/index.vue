<template>
  <div class="class-type-overview-page">
    <ul>
      <li v-for="(item, index) in legendList" :key="index" @click="handleClick(item, index)">
        <div class="img">
          <img :src="getAssetsFile(`ScreenMiddle/OverviewPage/${item.icon}.png`)" style="width: 50px; height: 40px;" />
        </div>

        <div class="li-right">
          <div class="name">{{ item.name }}</div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
  import { onMounted, onUnmounted, ref, watch } from 'vue'
  import moment from 'moment'
  import { useIntervalFn } from '@vueuse/core'

  import { clearJueRoadPoints, setJueRoadPoints } from '@/hooks/useOverView.js'
  import { getAssetsFile } from '@/utils/index.js'
  import lib from '@/utils/lib'

  const legendList = ref([
    {
      name: '掘路施工',
      icon: 'JueRoadIcon1',
      isActive: false, // 默认不激活，不撒点
      type: 'jueRoad'
    }
  ])

  // 掘路施工数据
  const jueRoadData = ref([])
  let controller = null

  // 获取掘路施工数据
  const getJueRoadData = () => {
    console.log('开始获取掘路施工数据')
    controller = new AbortController()
    const { signal } = controller
    // 调试数据
    // const params = {
    //   startDate: '2025-07-14 00:00:00',
    //   endDate: '2026-07-15 00:00:00',
    //   projectId: lib.store().screen.projectId
    // }

    // 带有是否回溯的判断
    const params = {
      // 回溯的起始日期（用户选的哪一天）
      startDate: lib.store().screen.process.isRecall ? `${lib.store().screen.process.dateTime} 00:00:00` : moment().format('YYYY-MM-DD 00:00:00'),
      // 回溯动画当前进度的具体时间点（精确到时分秒）
      endDate: lib.store().screen.process.isRecall ? lib.store().screen.process.nowDateTime : moment().format('YYYY-MM-DD 23:59:59'),
      projectId: lib.store().screen.projectId
    }
    lib.api.overViewPageApi
      .jueRoadList(params, signal)
      .then((res) => {
        cancelJueRoadApi()
        console.log('掘路施工接口响应:', res)
        console.log('响应状态:', res.status)
        console.log('响应数据:', res.data)
        console.log('响应成功标志:', res.success)
        
        if (res.success) {
          console.log('掘路施工数据获取成功:', res.result)
          jueRoadData.value = res.result || []
          // 只有在激活状态时才撒点
          if (legendList.value[0].isActive) {
            console.log('当前处于激活状态，开始撒点')
            setJueRoadPoints(jueRoadData.value)
          } else {
            console.log('当前不处于激活状态，不撒点')
          }
        } else {
          console.log('掘路施工数据获取失败，错误信息:', res.message || res.msg || '未知错误')
          console.log('完整响应:', res)
          
          // 尝试不同的错误处理方式
          if (res.data && res.data.success === false) {
            console.log('从res.data中获取错误信息:', res.data.message || res.data.msg)
          }
          
          jueRoadData.value = []
        }
      })
      .catch((error) => {
        console.log('掘路施工数据获取异常:', error)
        console.log('错误详情:', {
          message: error.message,
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
          config: error.config
        })
        
        // 如果是网络错误，尝试不传signal参数
        if (error.message && error.message.includes('aborted')) {
          console.log('请求被取消，可能是signal参数问题')
        }
        
        jueRoadData.value = []
      })
  }

  const cancelJueRoadApi = () => {
    if (!controller) return
    controller.abort()
  }

  const handleClick = (item, index) => {
    console.log('掘路施工图例点击，当前状态:', item.isActive)
    
    // 切换掘路施工的显示状态
    if (item.isActive) {
      // 当前是激活状态，切换到非激活状态
      console.log('切换到非激活状态')
      item.isActive = false
      item.icon = 'JueRoadIcon1'
      clearJueRoadPoints()
    } else {
      // 当前是非激活状态，切换到激活状态
      console.log('切换到激活状态，开始获取数据并撒点')
      item.isActive = true
      item.icon = 'JueRoadIcon2'
      
      // 切换到激活状态时才调用接口获取数据
      getJueRoadData()
    }
  }

  const { pause, resume } = useIntervalFn(
    () => {
      // 移除定时获取数据，只在点击时才获取
      // getJueRoadData()
    },
    5000,
    { immediateCallback: false, immediate: false } // 不立即执行，也不自动开始
  )

  watch(
    () => lib.store().screen.projectId,
    (value) => {
      // 项目切换时，如果当前是激活状态，重新获取数据
      if (legendList.value[0].isActive) {
        console.log('项目切换，重新获取掘路施工数据')
        getJueRoadData()
      }
    },
    {
      immediate: false // 不立即执行
    }
  )

  watch(
    () => lib.store().screen.process.isRecall,
    (val) => {
      if (val) {
        // 回溯时暂停定时器（虽然现在没有定时器了）
        pause()
      } else {
        // 退出回溯时，如果当前是激活状态，重新获取数据
        if (legendList.value[0].isActive) {
          console.log('退出回溯，重新获取掘路施工数据')
          getJueRoadData()
        }
      }
    }
  )

  watch(
    () => lib.store().screen.process.nowDateTime,
    () => {
      // 时间变化时，如果当前是激活状态，重新获取数据
      if (legendList.value[0].isActive) {
        console.log('时间变化，重新获取掘路施工数据')
        getJueRoadData()
      }
    }
  )

  onUnmounted(() => {
    cancelJueRoadApi()
    clearJueRoadPoints()
  })
</script>

<style scoped lang="scss">
  .class-type-overview-page {
    position: absolute;
    right: 0;
    bottom: -1480px;
    width: 294px;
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
        padding-left: 40px;
        cursor: pointer;
        .img {
          display: inline-block;
          width: 66px;
          margin: auto 0;
          margin-right: 34px;
        }
        .li-right {
          margin: auto 0;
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