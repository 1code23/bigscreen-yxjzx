<!-- 路面状况预测 -->
<template>
  <div class="pavement-condition-prediction">
    <XJHeaderCard title="路面专项维修建议" />
    <MaintenanceProposal />
    <!-- <XJHeaderCard title="路面技术状况预测与养护建议"></XJHeaderCard>
    <TableCon
      :is-show-index="true"
      :table-header="tableHeader"
      :table-data="tableData"
      v-model:active-index="activeIndex"
      :is-active-row="true"
      @handle-click-row="handleClickRow"
      height="261px"></TableCon> -->
    <XJHeaderCon title="路面性能退化曲线" mt-16></XJHeaderCon>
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
  </div>
</template>

<script setup>
  // import PlanChart from './Components/PlanChart.vue' //路面性能退化曲线图表
  import AutoSwichTable from '@/components/AutoSwichTable/index.vue'
  import TableCon from '@/components/TableCon/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  import XJHeaderCon from '@/components/XJHeaderCon/index.vue'
  import MaintenanceProposal from '@/views/Screen/ScreenLeft/Components/EvaluatePage/PavementBehavior/Components/MaintenanceProposal.vue'

  import { roadSectionSituation } from '@/hooks/useEvaluatePage.js'
  import { getAssetsFile } from '@/utils/index.js'
  import lib from '@/utils/lib.ts'
  import List from '@/utils/花木片区道路技术状况数据.json'
  import ListSix from '@/utils/花木道路评价示例数据.json'
  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  const staticChartBg = ref(getAssetsFile('ScreenRight/EvaluatePage/StaticChartBg/image-bg3.png'))
  const activeIndex = ref(null) // 选中的第几条 索引+1
  const tableHeader = ref([
    {
      label: '路格名称',
      prop: 'structureResourceName'
    },
    {
      label: 'PQI评分',
      prop: 'pqi',
      width: '200px'
    },
    {
      label: '退化至不合格用时',
      prop: 'time',
      width: '150px'
    }
  ])
  const tableData = ref([
    {
      name: '东绣路西侧（浦建路-锦安西路）',
      grade: 64.53,
      time: '0.7年',
      // id: 257,
      id: 33,
      remarks: { '2025年': '日常养护', '2026年': '预防性养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '预防性养护' }
    },
    {
      name: '锦康路西侧（丁香路-张家浜桥）',
      grade: 67.93,
      time: '0.7年',
      // id: 241,
      id: 41,
      remarks: { '2025年': '预防性养护', '2026年': '日常养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '日常养护' }
    },
    {
      name: '锦延路南侧（杨高南路-锦康路）',
      grade: 68.87,
      time: '1年',
      // id: 230,
      remarks: { '2025年': '日常养护', '2026年': '预防性养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '预防性养护' }
    },
    {
      name: '东绣路东侧（浦建路-锦康路）',
      grade: 69.32,
      time: '1年',
      // id: 231,
      remarks: { '2025年': '日常养护', '2026年': '日常养护', '2027年': '预防性养护', '2028年': '日常养护', '2029年': '日常养护' }
    },
    {
      name: '白杨路东侧（兰花路-樱花路）',
      grade: 70.22,
      time: '2年',
      // id: 227,
      id: 21,
      remarks: { '2025年': '日常养护', '2026年': '预防性养护', '2027年': '日常养护', '2028年': '预防性养护', '2029年': '日常养护' }
    },
    {
      name: '锦康路东侧（张家浜桥-丁香路）',
      grade: 70.28,
      time: '2年',
      // id: 228,
      id: 28,
      remarks: { '2025年': '预防性养护', '2026年': '日常养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '日常养护' }
    },
    {
      name: '白杨路西侧（芳华路-芳草路）',
      grade: 75.31,
      time: '2年',
      // id: 509,
      id: 144,
      remarks: { '2025年': '日常养护', '2026年': '日常养护', '2027年': '预防性养护', '2028年': '日常养护', '2029年': '预防性养护' }
    },
    {
      name: '白杨路西侧（兰花路-杜鹃路）',
      grade: 79.61,
      time: '3年',
      // id: 211,
      id: 155,
      remarks: { '2025年': '日常养护', '2026年': '预防性养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '预防性养护' }
    },

    {
      name: '白杨路西侧（龙汇路-芳华路）',
      grade: 79.98,
      time: '3年',
      // id: 531,
      id: 189,
      remarks: { '2025年': '日常养护', '2026年': '预防性养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '预防性养护' }
    },
    {
      name: '芳芯路南侧（沪南路-连波路）',
      grade: 83.07,
      time: '3年',
      // id: 534,
      id: 190,
      remarks: { '2025年': '预防性养护', '2026年': '日常养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '日常养护' }
    },
    {
      name: '芳芯路南侧（连波路-白杨路）',
      grade: 83.73,
      time: '3年',
      // id: 533,
      id: 191,
      remarks: { '2025年': '日常养护', '2026年': '预防性养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '预防性养护' }
    },
    {
      name: '芳芯路北侧（白杨路-连波路）',
      grade: 86.2,
      time: '4年',
      // id: 497,
      id: 140,
      remarks: { '2025年': '日常养护', '2026年': '日常养护', '2027年': '预防性养护', '2028年': '日常养护', '2029年': '日常养护' }
    },
    {
      name: '花木路北侧（海桐路-玉兰路）',
      grade: 86.3,
      time: '4年',
      // id: 506,
      id: 143,
      remarks: { '2025年': '日常养护', '2026年': '预防性养护', '2027年': '日常养护', '2028年': '预防性养护', '2029年': '日常养护' }
    },
    {
      name: '花木路北侧（银霄路-白杨路）',
      grade: 90.62,
      time: '5年',
      // id: 507,
      remarks: { '2025年': '预防性养护', '2026年': '日常养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '日常养护' }
    },
    {
      name: '花木路北侧（白杨路-海桐路）',
      grade: 92.51,
      time: '5年',
      // id: 498,
      remarks: { '2025年': '日常养护', '2026年': '日常养护', '2027年': '预防性养护', '2028年': '日常养护', '2029年': '预防性养护' }
    }
  ])
  const currRemarks = ref({ '2025年': '日常养护', '2026年': '预防性养护', '2027年': '日常养护', '2028年': '日常养护', '2029年': '预防性养护' })
  const handleClickRow = ({ row, isSelect }) => {
    // 清除高亮路段
    lib.bmap.removeByTag('ProjectLineLightRight')
    // const lugeList = lib.store().screen.yearMonthValue == '2024-06' ? List : ListSix
    // const itemRow = lugeList.find((itemCon) => itemCon.id == row.id)
    removeDialog('EvaluateDetail') // 关闭弹框
    // currRemarks.value = row.remarks
    switch (true) {
      case row.pqi == 100:
        staticChartBg.value = getAssetsFile('ScreenRight/EvaluatePage/StaticChartBg/image-bg4.png')
        break
      case row.pqi >= 90:
        staticChartBg.value = getAssetsFile('ScreenRight/EvaluatePage/StaticChartBg/image-bg1.png')
        break
      case row.pqi >= 80:
        staticChartBg.value = getAssetsFile('ScreenRight/EvaluatePage/StaticChartBg/image-bg2.png')
        break
      default:
        staticChartBg.value = getAssetsFile('ScreenRight/EvaluatePage/StaticChartBg/image-bg3.png')
        break
    }
    if (isSelect) {
      removeDialog('EvaluateDetail')
      if (!row) return
      setLineLight(row)
      createPopWindow(
        'EvaluateDetail',
        {
          left: 0 + 'px',
          top: 130 + 'px',
          tag: 'EvaluateDetail',
          closeFunc: () => {
            lib.bmap.showLayerByTag(lib.enums.TagEnum.ProjectLine)
          }
        },
        row
      )
    }

    // lib.store().screen.pavementConditionPredictionChartBg = staticChartBg.value
  }
  // 对应路格高亮
  const setLineLight = (item) => {
    if (!item) return
    let lineData = [
      {
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: JSON.parse(item.coordinateBaidu)[0]
        }
      }
    ]
    // lib.bmap.flyTo(JSON.parse(item.coordinateBaidu)[0][0][0], JSON.parse(item.coordinateBaidu)[0][0][1], 15)
    lib.bmap.add({
      mapType: 'BLiner',
      tag: 'ProjectLineLightRight',
      options: {
        enablePicked: false,
        autoSelect: false,
        style: {
          borderColor: 'rgba(27, 142, 236, .6)',
          borderWeight: 2,
          strokeWeight: 10,
          strokeColor: 'blue'
        }
      },
      layerData: {
        type: 'FeatureCollection',
        features: lineData
      }
    })
  }
  onUnmounted(() => {
    lib.bmap.removeByTag('ProjectLineLightRight')
  })
  watch(
    () => [lib.store().screen.projectId, lib.store().screen.yearMonthValue],
    (value) => {
      roadSectionSituation('pqi', (resList) => {
        tableData.value = resList
      })
    },
    {
      immediate: true
    }
  )
</script>

<style scoped lang="scss">
  .pavement-condition-prediction {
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
