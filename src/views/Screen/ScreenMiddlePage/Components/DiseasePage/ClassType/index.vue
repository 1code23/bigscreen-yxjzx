<template>
  <div class="class-type-overview-page">
    <div class="source-type">
      <div class="source-item" :class="{ 'active': source.includes('wrj') }" @click="handleSourceClick('wrj')">无人机</div>
      <div class="source-item" :class="{ 'active': source.includes('qlhxjsb') }" @click="handleSourceClick('qlhxjsb')">巡检车
      </div>
    </div>
    <div class="disease-legend">
      <ul>
        <li :class="item.isActive ? 'active' : ''" v-for="(item, index) in ulList" :key="index"
          @click="handleClick(item, index)">
          <div class="img">
            <img :src="getAssetsFile(`MapImg/MapPoint/DiseaseIcon${item.icon}Legend.png`)" />
          </div>

          <div class="li-right">
            <div class="name">
              <span style="float: left">{{ item.name }}</span>
              <span style="float: right; padding-right: 10px">（{{ item.number }}）</span>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import moment from 'moment'

import { getDiseaseList, objRoad } from '@/hooks/useDiseasePage.js'
import { getAssetsFile } from '@/utils/index.js'
import lib from '@/utils/lib'
const ulList = ref([
  {
    name: '轻',
    code: '轻',
    icon: '1',
    isActive: false,
    number: 0
  },
  {
    name: '中',
    code: '中',
    icon: '2',
    isActive: false,
    number: 0
  },
  {
    name: '重',
    code: '重',
    icon: '3',
    isActive: false,
    number: 0
  },
  {
    name: '不分级',
    code: -1,
    icon: 'None',
    isActive: false,
    number: 0
  }
])
const source = ref([])
watch(
  () => objRoad.value,
  (value) => {
    // const typeNumber = value.typeNumber
    // let keys = Object.keys(typeNumber)
    // ulList.value.forEach((item) => {
    //   if (keys.includes(item.name)) {
    //     item.number = typeNumber[item.name]
    //   } else {
    //     item.number = 0
    //   }
    // })
  },
  {
    deep: true
  }
)
const handleClick = (item, index) => {
  ulList.value.forEach((data) => {
    data.isActive = data.name === item.name ? (data.isActive = !data.isActive) : false
  })

  const selectedItem = ulList.value.find((_) => _.isActive)
  if (!item.isActive) {
    lib.store().storeScreenDiseasePageStore.level = ''
  } else {
    lib.store().storeScreenDiseasePageStore.level = selectedItem?.code
  }

  // console.log(selectedItem.name, 'QQQQQQQQQ')
  // if (selectedItem) {
  //   getDiseaseList(selectedItem.name)
  // } else {
  getDiseaseList()
  // }
}
const handleSourceClick = (s) => {
  // 可选中和取消选择
  const index = source.value.indexOf(s)
  if (index > -1) {
    source.value.splice(index, 1)
  } else {
    source.value.push(s)
  }

  let diseasesourceList = []
  if (source.value.includes('wrj')) {
    diseasesourceList.push('wrj')
  }
  if (source.value.includes('qlhxjsb')) {
    diseasesourceList.push('znjc', 'znjc_fjdcd')
  }
  lib.store().storeScreenDiseasePageStore.diseaseParams.diseaseSourceList = diseasesourceList

  getDiseaseList()
}
const statisticLeveCount = () => {
  const params = {
    params: {
      projectId: lib.store().screen.projectId,
      // leaf: true,
      // checkStatus: true,
        assetStandardConfigId: lib.store().storeScreenDiseasePageStore.formDataTop.assetStandardConfigId, // 资产标准类型
      assetTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.assetTypeId,
      professionType: 'sz',
      // diseaseTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeId,
      diseaseTypeids: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeids,
      startDate: `${lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[0]}-01 00:00:00`,
      endDate: moment(lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[1]).endOf('month').format('YYYY-MM-DD 23:59:59'),
      statusList: lib.store().storeScreenDiseasePageStore.diseaseParams.statusList,
      screeRepairStatus: lib.store().storeScreenDiseasePageStore.diseaseParams.screeRepairStatus,
      typeCode: lib.store().storeScreenDiseasePageStore.typeCode
    }
  }
  lib.api.diseaseApi.statisticLeveCount(params).then((res) => {
    if (res.success) {
      ulList.value[0].number = res.result['轻']
      ulList.value[1].number = res.result['中']
      ulList.value[2].number = res.result['重']
      ulList.value[3].number = res.result['不分级']
    }
  })
}
const arrParams = [
  () => lib.store().storeScreenDiseasePageStore.formDataTop,
  () => lib.store().storeScreenDiseasePageStore.diseaseParams,
  () => lib.store().storeScreenDiseasePageStore.typeCode
]
watch(
  arrParams,
  () => {
    statisticLeveCount()
  },
  {
    deep: true,
    immediate: true
  }
)
</script>

<style scoped lang="scss">
.class-type-overview-page {
  position: absolute;
  top: 1307px;
  right: 20px;

  // width: 230px;
  .source-type {
    display: flex;
    align-items: flex-end;
    flex-direction: column;
    gap: 40px;
    height: 136px;
    margin-bottom: 35px;

    .source-item {
      width: 156px;
      height: 48px;
      background: url('@/assets/MapImg/MapPoint/sourceTypeBg.png') no-repeat center;
      background-size: 100% 100%;
      text-align: center;
      line-height: 48px;
      font-family: Alibaba PuHuiTi;
      font-weight: 500;
      font-size: 32px;
      color: #9DE5FA;
      cursor: pointer;

      &.active {
        color: #ffffff;
        background: url('@/assets/MapImg/MapPoint/sourceTypeBgActive.png') no-repeat center;
        background-size: 100% 100%;
      }
    }
  }

  .disease-legend {
    height: 443px;
    color: #ffffff;
    background: url('@/assets/MapImg/MapPoint/DiseaseLegendBg.png') no-repeat center;
    background-size: 100% 100%;
    border-radius: 5px;

    ul {
      padding: 21px 0;

      li {
        display: flex;
        align-items: center;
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
          // padding-left: 34px;
          // width:280px;
          min-width: 200px;
          text-align: center;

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
            text-align: center;
            text-transform: none;
          }
        }
      }
    }
  }
}
</style>
