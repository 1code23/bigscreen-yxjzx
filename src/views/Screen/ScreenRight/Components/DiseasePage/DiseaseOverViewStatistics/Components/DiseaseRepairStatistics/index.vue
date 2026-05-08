<template>
  <div class="disease-repair-right">
    <TitleBar>病害修复统计</TitleBar>
    <div class="flex justify-around pl50 pr50">
      <IconItem
        :class="activeClickCode == item.code ? 'active' : ''"
        v-for="(item, index) in iconData"
        :key="index"
        :data="item"
        @click="handleClickItem(item, index)"></IconItem>
    </div>
  </div>
</template>

<script setup>
  import { reactive, ref } from 'vue'
  import moment from 'moment'

  import TitleBar from '../TitleBar/index.vue'
  import IconItem from './IconItem.vue'

  import lib from '@/utils/lib'
  // const activeClickCode = ref(null)
  const activeClickCode = computed(() => {
    return lib.store().storeScreenDiseasePageStore.diseaseParams.screeRepairStatus
  })
  const iconData = reactive([
    {
      name: '累计派单病害',
      value: 0,
      icon: 'icon1',
      color: '#00F6FF',
      unit: '条'
    },
    // {
    //   name: '累计未派单病害',
    //   value: 0,
    //   icon: 'icon2',
    //   color: '#FFC251',
    //   unit: '条'
    // },
    {
      name: '累计修复病害',
      value: 0,
      icon: 'icon3',
      color: '#40FD38',
      unit: '条'
    }
  ])
  const repairStatisticsApi = () => {
    const params = {
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : [],
      startDate: `${lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[0]}-01 00:00:00`,
      endDate: moment(lib.store().storeScreenDiseasePageStore?.formDataTop?.yearMonthValue[1]).endOf('month').format('YYYY-MM-DD 23:59:59'),
      // diseaseTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeId,
      diseaseTypeids: lib.store().storeScreenDiseasePageStore.formDataTop.diseaseTypeids,
      assetStandardConfigId: lib.store().storeScreenDiseasePageStore.formDataTop.assetStandardConfigId, // 资产标准类型
      assetTypeId: lib.store().storeScreenDiseasePageStore.formDataTop.assetTypeId
    }
    lib.api.bigScreenDiseaseApi.repairStatistics(params).then((res) => {
      if (res.success) {
        iconData[0].name = res.result[0].name
        iconData[0].value = res.result[0].count
        iconData[0].code = res.result[0].code

        iconData[1].name = res.result[2].name
        iconData[1].value = res.result[2].count
        iconData[1].code = res.result[2].code

        // iconData[2].name = res.result[2].name
        // iconData[2].value = res.result[2].count
        // iconData[2].code = res.result[2].code
      }
    })
  }
  // 选中的item
  const handleClickItem = (item, index) => {
    if (activeClickCode.value == item.code) {
      // lib.store().storeScreenDiseasePageStore.diseaseParams.screeRepairStatus = null
      // activeClickCode.value = null
      return
    }
    lib.store().storeScreenDiseasePageStore.typeCode = null
    lib.store().storeScreenDiseasePageStore.diseaseParams.screeRepairStatus = item.code
  }
  const arrParams = [() => lib.store().screen.projectId, () => lib.store().storeScreenDiseasePageStore?.formDataTop]
  watch(
    arrParams,
    (value) => {
      repairStatisticsApi()
    },
    {
      immediate: true,
      deep: true
    }
  )
</script>

<style scoped lang="scss">
  .disease-repair-right {
    height: 388px;
    .active {
      background: url('@/assets/ScreenLeft/Components/DiseasePage/OverView/liBg.png') no-repeat center;
    }
  }
</style>
