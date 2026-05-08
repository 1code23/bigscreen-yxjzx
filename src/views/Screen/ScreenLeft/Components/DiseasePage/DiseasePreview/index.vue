<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-05-20 17:25:35
 * @LastEditors: qian
 * @LastEditTime: 2024-07-26 10:43:39
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\DiseasePage\DiseasePreview\index.vue
 * @Description:
 *
-->
<!-- 病害预览 -->
<template>
  <div class="disease-preview-screen-left">
    <XJHeaderCard title="病害总览"></XJHeaderCard>
    <div class="card-con">
      <div class="top-card">
        <div class="top-card-left">
          <div class="left-top">累计病害总数</div>
          <div class="left-bottom">
            <span class="num">{{ resultValue.totalCount }}</span>
            <span class="unit">条</span>
          </div>
        </div>
        <div class="top-card-right" pos-relative>
          <TopChart :result-value="resultValue"></TopChart>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  import moment from 'moment'

  // import BottomChart from './Components/bottomChart.vue'
  import TopChart from './Components/topChart.vue'
  import ProcessCom from './processCom.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'
  import MyChart from '@/components/MyChart/index.vue'

  import { getAssetsFile } from '@/utils/index.js'
  import lib from '@/utils/lib'
  const resultValue = reactive({
    finishedCount: 0,
    notFinishedCount: 0,
    totalCount: 0
  })
  const diseaseOverviewStatistics = () => {
    const params = {
      projectId: lib.store().screen.projectId
      // startDate: moment().format('YYYY-MM-DD 00:00:00'),
      // endDate: moment().format('YYYY-MM-DD 23:59:59')
    }
    lib.api.bigScreenDiseaseApi.diseaseOverviewStatistics({ params }).then((res) => {
      if (res.success) {
        for (let i in resultValue) {
          resultValue[i] = res.result[i]
        }
      }
    })
  }
  // onMounted(() => {
  //   diseaseOverviewStatistics()
  // })
  watch(
    () => lib.store().screen.projectId,
    (value) => {
      diseaseOverviewStatistics()
    },
    {
      immediate: true
    }
  )
</script>

<style scoped lang="scss">
  .disease-preview-screen-left {
    height: 500px;
    .top-card {
      display: flex;

      // flex-direction: column;
      align-items: center;
      justify-content: space-between;
      height: 300px;
      margin: 39px 37px 47px 36px;

      // background: linear-gradient(180deg, rgba(0, 76, 100, 0) 0%, #000f31 100%);
      // border-radius: 12px 12px 12px 12px;
      .top-card-left {
        width: 220px;
        height: 100%;
        text-align: center;
        .left-top {
          width: 215px;
          height: 59px;

          // margin: auto;
          margin-top: 48px;
          font-family: 'Source Han Sans CN';
          font-size: 31px;
          font-style: normal;
          font-weight: bold;
          line-height: 59px;
          color: #ffffff;
          text-align: center;
          text-transform: none;
          background: url('@/assets/ScreenLeft/Components/DiseasePage/DiseasePreview/top-title.png') no-repeat center;
        }
        .left-bottom {
          width: 181px;
          height: 150px;
          margin: auto;
          background: url('@/assets/ScreenLeft/Components/DiseasePage/DiseasePreview/bottom-img.png') no-repeat bottom;
          background-size: 181px 70px;
          .num {
            font-family: PangMenZhengDao;
            font-size: 63px;
            font-style: normal;
            font-weight: 400;
            line-height: 155px;
            color: #00f6ff;
            text-align: left;
            text-transform: none;
          }
          .unit {
            font-family: 'Source Han Sans CN';
            font-size: 37px;
            font-style: normal;
            font-weight: 500;
            line-height: 95px;
            color: #ffffff;
            text-align: left;
            text-transform: none;
          }
        }
      }
      .top-card-right {
        flex: 1;
        height: 100%;
      }
    }
  }
</style>
