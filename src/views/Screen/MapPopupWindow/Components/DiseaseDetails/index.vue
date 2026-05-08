<!--
 * @Author: lugege 2307332659@qq.com
 * @Date: 2024-06-11 15:35:34
 * @LastEditors: qian
 * @LastEditTime: 2024-07-26 17:01:08
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\MapPopupWindow\Components\DiseaseDetails\index.vue
 * @Description:
 *
-->
<!-- 病害详情 -->
<template>
  <div class="disease-details-popup">
    <PopTitle style="position: absolute; width: 100%" top-10 @handle-close="handleCloseAll">病害详情（{{ dispatch ? '派单' : '未派单' }}）</PopTitle>
    <!-- <DiseaseDetailsNotSent :data="data"></DiseaseDetailsNotSent> -->
    <DiseaseDetailsSend v-if="dispatch" :data="diseaseResult"></DiseaseDetailsSend>
    <DiseaseDetailsNotSent v-else :data="diseaseResult"></DiseaseDetailsNotSent>
  </div>
</template>
<script>
  export default {
    name: 'DiseaseDetails'
  }
</script>
<script setup>
  import { onMounted, reactive, ref } from 'vue'
  import moment from 'moment'

  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'
  import DiseaseList from './DiseaseList/index.vue'
  import DiseaseProcess from './DiseaseProcessNew/index.vue'
  import ImgCard from '@/components/ImgCard/index.vue'
  import ImgShowDisease from '@/components/ImgShowDisease/index.vue'
  import TableCon from '@/Components/TableCon/index.vue'
  import DiseaseDetailsNotSent from '@/views/Screen/MapPopupWindow/Components/DiseaseDetailsNotSent/index.vue'
  import DiseaseDetailsSend from '@/views/Screen/MapPopupWindow/Components/DiseaseDetailsSend/index.vue'

  import lib from '@/utils/lib'
  const { storeScreenMapPoint } = lib.store()
  const props = defineProps({
    data: {
      type: Object,
      default: () => {
        return {}
      }
    }
  })
  const handleClose = inject('handleClose')

  const tableHeader = ref([
    {
      label: '病害名称',
      prop: 'name'
    },
    {
      label: '病害记录时间',
      prop: 'time'
    }
  ])
  const tableData = ref([
    {
      name: '细微横向裂缝',
      time: '2023.01.30'
    },
    {
      name: '细微横向裂缝',
      time: '2023.01.30'
    }
  ])
  const diseaseData = ref({})
  onMounted(() => {
    getDiseaseInfo()
  })
  const handleCloseAll = () => {
    // storeScreenMapPoint.setActiveIcon({ tag: '病害', active: false })
    handleClose()
  }

  const relationDiseaseList = ref([])
  const diseasevalue = ref({}) // 病害详情
  const diseaseWorkOrder = ref({}) // 工单信息
  const dispatch = ref(false) // 是否派单默认否
  const diseaseResult = ref({})
  const getDiseaseInfo = () => {
    // 1037 props.data.id
    lib.api.diseaseApi[props.data.isNewApi ? 'getOriDiseaseData' : 'getDiseaseData']({ id: props.data.id }).then((res) => {
      if (res.success) {
        diseaseResult.value = res.result
        diseasevalue.value = res.result?.disease
        dispatch.value = res.result?.disease?.dispatch
        diseaseWorkOrder.value = res.result?.diseaseWorkOrder
        relationDiseaseList.value = res.result?.disease?.diseaseProcessReturnDto?.relationDiseaseList || []
      }
    })
  }
</script>

<style scoped lang="scss">
  .disease-details-popup {
    // width: 1155px;
    // height: auto;
    // min-height: 1500px;
    // padding-bottom: 60px;
    // color: #ffffff;
    // background: url('@/assets/MapPopupWindow/DiseaseDetailsBg.png') no-repeat center;
    // background-size: 100% 100%;
    // .body-con {
    //   // padding: 0 37px;
    //   display: flex;
    //   justify-content: space-around;
    // }
  }
</style>
