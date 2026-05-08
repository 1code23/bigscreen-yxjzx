<!--
 * @Author: yaozhen 2714399507@qq.com
 * @Date: 2024-07-26 15:05:29
 * @LastEditors: tianmengxue 3117180756@qq.com
 * @LastEditTime: 2025-03-05 14:28:45
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\EvaluatePage\PavementBehavior\Components\MaintenanceProposal.vue
 * @Description: 路面专项维修建议
 *
-->

<template>
  <div class="maintenance-proposal">
    <!-- <AutoSwichTable
      :is-show-index="true"
      :table-header="tableHeader"
      :table-data="tableData"
      height="261px"
      @handle-click-row="handleClickRow"></AutoSwichTable> -->
    <TableCon
      :is-show-index="true"
      :table-header="tableHeader"
      :table-data="tableData"
      v-model:active-index="activeIndex"
      :is-active-row="true"
      @handle-click-row="handleClickRow"
      height="150px"></TableCon>
    <!-- <el-carousel ref="carouselRef" height="338px" indicator-position="none" :autoplay="false" direction="vertical" mt-14>
      <el-carousel-item v-for="item in 4" :key="item">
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
              <span class="value">面层翻修</span>
            </div>
            <div class="detail-item">
              <span class="label">具体建议</span>
              <span class="value">微罩面、微表处、4cm铣刨加罩、全深度铣刨加罩</span>
            </div>
          </div>
        </div>
      </el-carousel-item>
    </el-carousel> -->
  </div>
</template>
<script setup>
  import AutoSwichTable from '@/components/AutoSwichTable/index.vue'
  import TableCon from '@/components/TableCon/index.vue'

  import { roadSectionSituation } from '@/hooks/useEvaluatePage.js'
  import lib from '@/utils/lib.ts'
  import List from '@/utils/花木片区道路技术状况数据.json'
  import ListSix from '@/utils/花木道路评价示例数据.json'
  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  const activeIndex = ref(null) // 选中的第几条 索引+1
  const tableHeader = ref([
    {
      label: '路格名称',
      prop: 'structureResourceName'
    },
    {
      label: 'PCI评分',
      prop: 'pci',
      width: '140px'
    },
    {
      label: '道路等级',
      prop: 'roadLevelName',
      width: '150px'
    }
  ])
  const tableData = ref([
    {
      name: '东建路北侧（锦绣路-东绣路）',
      grade: '64.55',
      level: '次干路',
      // id: 185
      id: 289
    },
    {
      name: '东建路北侧（锦安东路-锦绣路）',
      grade: '65.54',
      level: '次干路',
      // id: 531
      id: 288
    },
    {
      name: '东建路南侧（东绣路-锦绣路）',
      grade: '66.12',
      level: '次干路',
      // id: 635
      id: 292
    },
    {
      name: '东建路南侧（锦和路-东绣路）',
      grade: '67.02',
      level: '次干路',
      // id: 294
      id: 291
    },
    {
      name: '锦和路南侧（东建路（西）-东绣路（东））',
      grade: '67.4',
      level: '次干路',
      // id: 221
      id: 302
    },
    {
      name: '东建路北侧（东绣路-锦和路）',
      grade: '67.41',
      level: '次干路',
      id: 290
    }
  ])

  // 轮播图的引用
  const carouselRef = ref()
  // 轮播图的下一页方法
  const carouselNext = () => carouselRef.value.next()
  const handleClickRow = ({ row, isSelect }) => {
    // 清除高亮路段
    lib.bmap.removeByTag('ProjectLineLight')
    removeDialog('EvaluateDetail')
    // removeDialog('PlanDetail') // 关闭弹框
    if (isSelect) {
      if (!row) return
      setLineLight(row)
      createPopWindow(
        'EvaluateDetail',
        {
          left: 0 + 'px',
          top: 130 + 'px',
          tag: 'EvaluateDetail',
          closeFunc: () => {
            // lib.bmap.showLayerByTag(lib.enums.TagEnum.ProjectLine)
          }
        },
        row
        // itemRow
      )
    }
    // // 清除高亮路段
    // lib.bmap.removeByTag('ProjectLineLight')
    // const lugeList = lib.store().screen.yearMonthValue == '2024-06' ? List : ListSix

    // const itemRow = lugeList.find((itemCon) => itemCon.id == row.id)
    // removeDialog('PlanDetail') // 关闭弹框
    // if (isSelect) {
    //   removeDialog('EvaluateDetail')
    //   if (!itemRow) return
    //   setLineLight(itemRow)
    //   createPopWindow(
    //     'EvaluateDetail',
    //     {
    //       left: 0 + 'px',
    //       top: 130 + 'px',
    //       tag: 'EvaluateDetail',
    //       closeFunc: () => {
    //         // lib.bmap.showLayerByTag(lib.enums.TagEnum.ProjectLine)
    //       }
    //     },
    //     itemRow
    //   )
    // }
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
      tag: 'ProjectLineLight',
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
    lib.bmap.removeByTag('ProjectLineLight')
  })
  watch(
    () => [lib.store().screen.projectId, lib.store().screen.yearMonthValue, lib.store().screen.selectedRoadType],
    (value) => {
      roadSectionSituation('pci', (resList) => {
        tableData.value = resList
      })
    },
    {
      immediate: true
    }
  )
</script>
<style lang="scss" scoped>
  .maintenance-proposal {
    margin-top: 11px;
    .maintenance-content {
      padding-bottom: 41px;
      background: linear-gradient(90deg, rgb(11 98 134 / 0%) 0%, rgb(17 140 191 / 61%) 49%, rgb(11 98 134 / 0%) 100%);
      border-radius: 10px;
      box-shadow: 0 3px 6px 1px rgb(0 0 0 / 16%);
      .title {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px 0;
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
  }
</style>
