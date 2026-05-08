<template>
  <div class="over-view-disease-one">
    <TitleBar>病害总览</TitleBar>
    <ul>
      <li :class="typeCode == item.code ? 'active' : ''" v-for="(item, index) in textList" :key="index" @click="handleClick(item, index)">
        <div class="item-top">
          <span :class="`num ${item.color}`">{{ item.num }}</span>
          <span class="unit">{{ item.unit }}</span>
        </div>
        <img :src="getAssetsFile(`ScreenLeft/Components/DiseasePage/OverView/${item.icon}.png`)" />
        <div class="text">{{ item.text }}</div>
      </li>
    </ul>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'
  import moment from 'moment'

  import TitleBar from '../TitleBar/index.vue'

  import { getAssetsFile } from '@/utils'
  import { storeToRefs } from 'pinia'
  import lib from '@/utils/lib'

  const { typeCode } = storeToRefs(lib.store().storeScreenDiseasePageStore)
  const textList = ref([
    {
      num: '0',
      unit: '条',
      icon: 'diseaseIcon',
      text: '累计病害线索',
      color: 'blue'
    },
    {
      num: '0',
      unit: '条',
      icon: 'findIcon',
      text: '累计校核病害',
      color: 'yellow'
    }
  ])
  const handleClick = (item, index) => {
    if (typeCode.value == item.code) {
      return
    }
    lib.store().storeScreenDiseasePageStore.diseaseParams.screeRepairStatus = null
    lib.store().storeScreenDiseasePageStore.typeCode = item.code
  }

  const diseaseOverviewApi = () => {
    const params = {
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : [],
      startDate: `${lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[0]}-01 00:00:00`,
      endDate: moment(lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[1]).endOf('month').format('YYYY-MM-DD 23:59:59'),
      // diseaseTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeId,
      diseaseTypeids: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeids,
      assetStandardConfigId: lib.store().storeScreenDiseasePageStore.formDataTop.assetStandardConfigId, // 资产标准类型
      assetTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.assetTypeId
    }
    lib.api.bigScreenDiseaseApi.diseaseOverview(params).then((res) => {
      if (res.success) {
        textList.value[0].num = res.result[0].count
        textList.value[0].text = res.result[0].name
        textList.value[0].code = res.result[0].code

        textList.value[1].num = res.result[1].count
        textList.value[1].text = res.result[1].name
        textList.value[1].code = res.result[1].code

        // lib.store().storeScreenDiseasePageStore.typeCode = textList.value[index].code
      }
    })
  }
  const arrParams = [() => lib.store().screen.projectId, () => lib.store().storeScreenDiseasePageStore?.formDataTop]
  watch(
    arrParams,
    (value) => {
      diseaseOverviewApi()
    },
    {
      immediate: true,
      deep: true
    }
  )
</script>

<style scoped lang="scss">
  .over-view-disease-one {
    ul {
      display: flex;
      justify-content: space-around;
      li {
        width: 268px;
        text-align: center;
        cursor: pointer;
        &.active {
          background: url('@/assets/ScreenLeft/Components/DiseasePage/OverView/liBg.png') no-repeat center;
        }
        .item-top {
          .num {
            font-family: PangMenZhengDao;
            font-size: 63px;
            font-style: normal;
            font-weight: 400;
            line-height: 100px;
            text-align: left;
            text-transform: none;
            &.blue {
              color: #00f6ff;
            }
            &.yellow {
              color: #ffe345;
            }
          }
          .unit {
            padding-left: 8px;
            font-family: 'Source Han Sans SC';
            font-size: 37px;
            font-style: normal;
            font-weight: 500;
            color: #ffffff;
            text-align: left;
            text-transform: none;
          }
        }
        .text {
          font-family: 'Source Han Sans SC';
          font-size: 31px;
          font-style: normal;
          font-weight: bold;
          line-height: 80px;
          color: #ffffff;
          text-align: left;
          text-align: center;
          text-transform: none;
          background: url('@/assets/ScreenLeft/Components/DiseasePage/OverView/textBg.png') no-repeat center;
        }
      }
    }
  }
</style>
