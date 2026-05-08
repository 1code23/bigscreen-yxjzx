<template>
  <div class="plan-detail-pop">
    <PopTitle>工单详情</PopTitle>
    <el-scrollbar style="height: 1200px">
      <div class="body-con">
        <RowItem title="工单名称:" :text="data.name"></RowItem>
        <RowItem title="工单编码:" :text="data.code"></RowItem>
        <RowItem title="专业类型:" :text="data.majorType"></RowItem>
        <RowItem title="巡检类型:" :text="data.inspectionType"></RowItem>
        <RowItem title="封闭类型:" :text="data.closeTime"></RowItem>
        <RowItem title="作业类型:" :text="data.jobType"></RowItem>
        <RowItem title="紧急程度:" :text="data.urgency"></RowItem>
        <RowItem title="工单起止时间:" :text="data.startTime"></RowItem>
        <RowItem title="实际起止时间:" :text="data.endTime"></RowItem>
        <RowItem title="巡检路线:" :text="data.line"></RowItem>
        <RowItem title="巡检车辆:" :text="data.car"></RowItem>
        <RowItem title="巡检设备:" :text="data.equip"></RowItem>
        <RowItem title="巡检人员:" :text="data.person"></RowItem>
        <RowItem title="工单路线覆盖率:" :text="data.onePer"></RowItem>
        <RowItem title="已完成路线覆盖率:" :text="data.twoPer"></RowItem>
        <!-- <el-button style="font-size: 18px" type="primary" @click="handeLine">路线轨迹</el-button> -->
        <div class="bottom-video">
          <video src="@/assets/newVideo.mp4" width="100%" height="100%" controls="controls"></video>
        </div>
      </div>
      <!-- <div class="body-con">
        <RowItem title="工单名称:" :text="data.name"></RowItem>
        <RowItem title="工单编码:" :text="data.code"></RowItem>
        <RowItem title="专业类型:" :text="lib.utils.getNameByCode(data?.professionType,'jhbh_zylx')"></RowItem>
        <RowItem title="巡检类型:" :text="lib.utils.getNameByCode(data?.inspectionType,'jhb_xjlx')"></RowItem>
        <RowItem title="封闭类型:" :text="lib.utils.getNameByCode(data?.closeType,'jhb_fblx')"></RowItem>
        <RowItem title="作业类型:" :text="lib.utils.getNameByCode(data?.workType,'jhb_zylx')"></RowItem>
        <RowItem title="紧急程度:" :text="lib.utils.getNameByCode(data?.urgentLevel,'jhb_jjcd')"></RowItem>
        <RowItem title="工单起止时间:" :text="`${data.planStartDate ? moment(data.planStartDate).format('YYYY-MM-DD HH:mm:ss') : '--'}~${data.planEndDate ? moment(data.planEndDate).format('YYYY-MM-DD HH:mm:ss') : '--'}`"></RowItem>
        <RowItem title="实际起止时间:" :text="data.endTime"></RowItem>
        <RowItem title="巡检路线:" :text="data.line"></RowItem>
        <RowItem title="巡检车辆:" :text="data.car"></RowItem>
        <RowItem title="巡检设备:" :text="data.equip"></RowItem>
        <RowItem title="巡检人员:" :text="data.person"></RowItem>
        <RowItem title="工单路线覆盖率:" :text="data.onePer"></RowItem>
        <RowItem title="已完成路线覆盖率:" :text="data.twoPer"></RowItem>
        <el-button style="font-size: 18px" type="primary" @click="handeLine">路线轨迹</el-button>
        <div class="bottom-video">
          <video src="@/assets/newVideo.mp4" width="100%" height="100%" controls="controls"></video>
        </div>
      </div> -->
    </el-scrollbar>
  </div>
</template>

<script setup>
  import { onMounted, onUnmounted, reactive, ref } from 'vue'
  import moment from 'moment'

  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'

  // const handleClose = inject('handleClose')
  import lib from '@/utils/lib'
  import listCarTrack from '@/utils/沪BTJ118.json'
  import { ElScrollbar } from 'element-plus'
  import { ElButton } from 'element-plus'
  const props = defineProps({
    data: {
      type: Object,
      default: () => {}
    }
  })
  const { screen } = lib.store()
  const handleClose = inject('handleClose')
  let lineLayer = null
  // 设置轨迹
  const setTrack = () => {
    const arr = []
    listCarTrack.forEach((item) => {
      arr.push([item.longitude, item.latitude])
    })
    // const data = [{ geometry: { type: 'LineString', coordinates: arr } }]
    // // 线路
    // lineLayer = new mapvgl.LineLayer({
    //   width: 10,
    //   color: 'rgba(55, 71, 226, 0.9)',
    //   style: 'road',
    //   enablePicked: true,
    //   onClick: (e) => {
    //     console.log(e)
    //   }
    // })
    // lib.MyMap.addMapvLayer(lineLayer)
    // lineLayer.setData(data)

    const trackLine = {
      mapType: 'BLiner',
      tag: 'trackLine',
      options: {
        enablePicked: false,
        autoSelect: false,
        pickWidth: 30,
        pickHeight: 30,
        style: {
          // borderColor: 'rgba(27, 142, 236, .6)',
          // borderWeight: 2,
          strokeStyle: 'dashed',
          strokeWeight: 5,
          strokeColor: 'rgba(55, 71, 226, 0.9)'
        }
      },
      onClick: (e) => {
        console.log(e)
      },
      coordinates: arr
    }
    lib.bmap.add(trackLine)
  }
  const clearTrack = () => {
    lib.bmap.removeByTag('trackLine')

    // trackAni.value.cancel()
    // lib.MyMap.setFly({ isClear: true })
    // 清除线路
    // lineLayer && lib.MyMap.removeMapvLayer(lineLayer)
    // lineLayer = null
    // 清除图标
    // carlineLayer.value ? lib.MyMap.removeMapvLayer(carlineLayer.value) : ''
    // carlineLayer.value = null

    // trackAni.value = null
  }
  const handeLine = () => {
    // handleClose()
    setTrack()
    screen.isSetCarTrack = true // 显示车辆轨迹
  }
  onMounted(() => {})
  onUnmounted(() => {
    clearTrack()
  })
</script>

<style scoped lang="scss">
  .plan-detail-pop {
    width: 600px;
    height: 1342.93px;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsBg.png') no-repeat center;
    background-size: 100% 100%;
    .body-con {
      padding: 0 37px;
      .bottom-video {
        width: 100%;
        height: 288px;
        margin-top: 25px;
      }
    }
  }
</style>
