<!-- 评价详情 -->
<template>
  <div class="evaluate-detail-pop">
    <PopTitle>评价详情</PopTitle>
    <el-scrollbar style="height: 1150px">
      <div class="body-con">
        <RowItem title="路格名称:" :text="data?.structureAlias"></RowItem>
        <RowItem title="RQI评级:" :text="`${data?.rqi ?? '--'} (${data?.rqiLevel || '-'})`"></RowItem>
        <RowItem title="PCI评级:" :text="`${data?.pci ?? '--'} (${data?.pciLevel || '-'})`"></RowItem>
        <RowItem title="PQI评级:" :text="`${data?.pqi ?? '--'} (${data?.pqiLevel || '-'})`"></RowItem>
        <RowItem title="养护策略:" :text="data?.maintenanceStrategy ?? '--'"></RowItem>
      </div>
      <div class="maintenance-content">
        <div class="title">
          <img src="@/assets/ScreenLeft/Components/EvaluatePage/PavementBehavior/MaintenanceProposal/maintenance-content-title-left.png" />
          <span>当前养护策略</span>
          <img src="@/assets/ScreenLeft/Components/EvaluatePage/PavementBehavior/MaintenanceProposal/maintenance-content-title-right.png" />
        </div>
        <div class="details">
          <div class="detail-item">
            <span class="label">养护项目</span>
            <span class="value">面层</span>
          </div>
          <div class="detail-item">
            <span class="label">养护策略</span>
            <span class="value">{{ data?.maintenanceStrategy || '--' }}</span>
          </div>
          <div class="detail-item">
            <span class="label">具体建议</span>
            <span class="value">微罩面、微表处、4cm铣刨加罩、全深度铣刨加罩</span>
          </div>
        </div>
      </div>
      <XJHeaderCon title="路面性能退化曲线" mt-16 pl-30></XJHeaderCon>
      <img class="static-chart" :src="staticChartBg" />
      <div class="maintenance-remarks">
        <div class="title">
          <img src="@/assets/ScreenLeft/Components/EvaluatePage/PavementBehavior/MaintenanceProposal/maintenance-content-title-left.png" />
          <span>未来5年养护建议</span>
          <img src="@/assets/ScreenLeft/Components/EvaluatePage/PavementBehavior/MaintenanceProposal/maintenance-content-title-right.png" />
        </div>
        <div class="details">
          <div class="detail-item" v-for="(item, key) in currRemarks" :key="key">
            <span class="label">{{ key }}</span>
            <span class="value">{{ item }}</span>
          </div>
        </div>
      </div>
    </el-scrollbar>
  </div>
</template>

<script setup lang="tsx">
  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'
  import XJHeaderCon from '@/components/XJHeaderCon/index.vue'

  import { getAssetsFile } from '@/utils/index.js'
  import lib from '@/utils/lib.ts'
  import { ElScrollbar } from 'element-plus'
  interface EvaluateDetailProps {
    data?: any
  }
  const props = withDefaults(defineProps<EvaluateDetailProps>(), {
    data: null
  })
  const ObjRating = {
    A: '优',
    B: '良',
    C: '合格',
    D: '不合格'
  }
  const currRemarks = ref({ '2025年': '日常养护', '2026年': '预防性养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '预防性养护' })
  const staticChartBg = ref('')
  onMounted(() => {
    switch (true) {
      case props.data?.pqi == 100:
        staticChartBg.value = getAssetsFile('ScreenRight/EvaluatePage/StaticChartBg/image-bg4.png')
        break
      case props.data?.pqi >= 90:
        staticChartBg.value = getAssetsFile('ScreenRight/EvaluatePage/StaticChartBg/image-bg1.png')
        break
      case props.data?.pqi >= 80:
        staticChartBg.value = getAssetsFile('ScreenRight/EvaluatePage/StaticChartBg/image-bg2.png')
        break
      default:
        staticChartBg.value = getAssetsFile('ScreenRight/EvaluatePage/StaticChartBg/image-bg3.png')
        break
    }
  })
  onUnmounted(() => {
    lib.bmap.removeByTag('ProjectLineLightRight')
    lib.bmap.removeByTag('ProjectLineLight')
  })
</script>

<style scoped lang="scss">
  .evaluate-detail-pop {
    width: 860px;
    height: 1300px;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsBg.png') no-repeat center;
    background-size: 100% 100%;
    .body-con {
      padding: 0 37px;
    }
    .maintenance-content {
      padding-bottom: 41px;
      background: linear-gradient(90deg, rgb(11 98 134 / 0%) 0%, rgb(17 140 191 / 61%) 49%, rgb(11 98 134 / 0%) 100%);
      border-radius: 10px;
      box-shadow: 0 3px 6px 1px rgb(0 0 0 / 16%);
      .title {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 11px 0 7px;
        span {
          font-family: PangMenZhengDao;
          font-size: 35px;
          font-weight: 400;
          color: #ffffff;
        }
        img {
          margin: 0 16px;
        }
      }
      .details {
        margin: 0 45px;
        .detail-item {
          display: flex;
          margin-bottom: 7px;
          .label {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 175px;
            min-height: 49px;
            font-family: 'Source Han Sans CN';
            font-size: 28px;
            font-weight: bold;
            color: #80f6ff;
            background: linear-gradient(125deg, rgb(27 189 201 / 53%) 0%, rgb(14 26 101 / 0%) 100%);
            border-radius: 13px;
          }
          .value {
            flex: 1;
            padding: 10px 0;
            margin-left: 9px;
            font-family: 'Source Han Sans CN';
            font-size: 28px;
            color: #ffffff;
          }
        }
      }
    }
    .static-chart {
      width: 820px;
      height: 895px;
      margin: 0 20px;
      margin-top: 20px;
    }
    .maintenance-remarks {
      height: 472px;
      margin-top: 20px;
      background: linear-gradient(90deg, rgb(11 98 134 / 0%) 0%, rgb(17 140 191 / 61%) 49%, rgb(11 98 134 / 0%) 100%);
      border-radius: 10px;
      box-shadow: 0 3px 6px 1px rgb(0 0 0 / 16%);
      .title {
        display: flex;
        align-items: center;
        justify-content: center;
        padding-top: 35px;
        span {
          font-family: PangMenZhengDao;
          font-size: 35px;
          font-weight: 400;
          color: #ffffff;
        }
        img {
          margin: 0 16px;
        }
      }
      .details {
        margin: 25px 40px;
        .detail-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
          .label {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 338px;
            height: 60px;
            font-family: 'Source Han Sans CN';
            font-size: 30px;
            font-weight: bold;
            color: #80f6ff;
            background: linear-gradient(180deg, #009aac 0%, #00708d 100%);
            border-radius: 5px;
          }
          .value {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 403px;
            height: 60px;
            font-family: 'Source Han Sans CN';
            font-size: 30px;
            color: #ffffff;
            background: rgb(0 246 255 / 22%);
            border-radius: 5px;
            box-shadow: inset 0 0 6px 1px rgb(0 246 255 / 22%);
          }
        }
      }
    }
  }
</style>
