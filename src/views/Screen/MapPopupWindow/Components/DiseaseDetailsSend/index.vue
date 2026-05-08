<!-- 病害详情(未派单) -->
<template>
  <div class="disease-details-popup">
    <!-- <PopTitle @handle-close="handleCloseAll">病害详情（派单）</PopTitle> -->
    <SubTitle w1023 pl46>病害基本信息</SubTitle>
    <div class="body-con">
      <div class="left">
        <div class="flex justify-around">
          <div w500>
            <!-- <RowItem
              color="#95E6FF"
              bg-color="rgba(255, 0, 0, 0)"
              title="专业类型:"
              :text="lib.utils.getNameByCode(resultValue?.professionType, 'zc_zylx')"></RowItem> -->
            <RowItem color="#95E6FF" bg-color="rgba(255, 0, 0, 0)" title="病害类型:" :text="resultValue?.diseaseType || '--'"></RowItem>
            <RowItem color="#95E6FF" bg-color="rgba(255, 0, 0, 0)" title="所属道路:" :text="resultValue?.roadName || '--'"></RowItem>
            <RowItem
              color="#95E6FF"
              bg-color="rgba(255, 0, 0, 0)"
              title="发现时间:"
              :text="resultValue?.collectTime ? moment(resultValue.collectTime).format('YYYY-MM-DD HH:mm:ss') : '--'"></RowItem>
            <!-- 陕西南路-南京南路 -->
            <RowItem
              color="#95E6FF"
              bg-color="rgba(255, 0, 0, 0)"
              title="病害尺寸:"
              :text="
                oriDisease.diseaseParamList ? oriDisease.diseaseParamList.map((item) => `${item.name}：${item.value.toFixed(2)} ${item.unit}`).join(',') : '--'
              "></RowItem>
          </div>
          <div w500>
            <RowItem color="#95E6FF" bg-color="rgba(255, 0, 0, 0)" title="设施类型:" :text="resultValue?.assetType || '--'"></RowItem>
            <RowItem color="#95E6FF" bg-color="rgba(255, 0, 0, 0)" title="病害严重等级:" :text="oriDisease?.diseaseTypeLevelName || '--'"></RowItem>
            <RowItem color="#95E6FF" bg-color="rgba(255, 0, 0, 0)" title="所属路格:" :text="resultValue?.structureName || '--'"></RowItem>
            <RowItem
              color="#95E6FF"
              bg-color="rgba(255, 0, 0, 0)"
              title="病害来源:"
              :text="resultValue?.diseaseSource ? lib.utils.getNameByCode(resultValue?.diseaseSource, 'ysbh_bhly') : '--'"></RowItem>
            <RowItem color="#95E6FF" bg-color="rgba(255, 0, 0, 0)" title="病害照片:">
              <template #text>
                <ImgShowDisease
                  v-if="resultValue?.imgRectId"
                  style="width: 278px; height: 152px"
                  :doc-id="resultValue.imgRectId"
                  :is-view="true" />
                  <!-- :rect="resultValue?.rect" imgIds-->
              </template>
            </RowItem>
          </div>
        </div>
        <SubTitle>病害派单信息</SubTitle>
        <div class="flex justify-around">
          <div w500>
            <RowItem color="#95E6FF" bg-color="rgba(255, 0, 0, 0)" title="是否高风险病害:" :text="resultValue?.highRisk ? '是' : '否'"></RowItem>
          </div>
          <div w500>
            <RowItem
              color="#95E6FF"
              bg-color="rgba(255, 0, 0, 0)"
              title="病害维修策略:"
              :text="lib.utils.getNameByCode(diseaseWorkOrder?.disposalStrategy, 'bhgd_czfs') || '--'"></RowItem>
          </div>
        </div>
        <SubTitle mt26>病害修复跟踪</SubTitle>
        <div class="flex justify-around">
          <div w500>
            <RowItem
              color="#95E6FF"
              bg-color="rgba(255, 0, 0, 0)"
              title="维修状态:"
              :text="lib.utils.getNameByCode(diseaseWorkOrder?.repairStatus, 'bhgd_wxzt') || '--'"></RowItem>
            <RowItem
              color="#95E6FF"
              bg-color="rgba(255, 0, 0, 0)"
              title="修复时间:"
              :text="diseaseWorkOrder?.repairDate ? moment(diseaseWorkOrder?.repairDate).format('YYYY-MM-DD HH:mm:ss') : '--'"></RowItem>
          </div>
          <div w500>
            <RowItem color="#95E6FF" bg-color="rgba(255, 0, 0, 0)" title="维修方法:" :text="diseaseWorkOrder?.method || '--'"></RowItem>
            <RowItem color="#95E6FF" bg-color="rgba(255, 0, 0, 0)" title="修复照片:">
              <template #text>
                <ImgShowDisease
                  v-if="diseaseWorkOrder?.repairImgIds"
                  style="width: 278px; height: 152px"
                  :doc-id="diseaseWorkOrder.repairImgIds"
                  :is-view="true" />
                <span v-else>--</span>
              </template>
            </RowItem>
          </div>
        </div>
      </div>
      <Process :result-value="resultValue" />
    </div>
    <SubTitle pl46>关联病害线索</SubTitle>
    <DiseaseList width="1362px" :data="relationDiseaseList"></DiseaseList>
  </div>
</template>
<script setup>
  import { onMounted, reactive, ref } from 'vue'
  import moment from 'moment'

  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'
  import SubTitle from '../Components/SubTitle/index.vue'
  import DiseaseList from '../DiseaseDetailsNotSent/DiseaseList/index.vue'
  import Process from './Process/index.vue'
  import ImgShowDisease from '@/components/ImgShowDisease/index.vue'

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
    handleClose()
  }

  const relationDiseaseList = ref([])
  const resultValue = ref({}) // 病害详情
  const diseaseWorkOrder = ref({}) // 工单信息
  const oriDisease = ref({}) // 原始病害等级
  const getDiseaseInfo = () => {
    resultValue.value = props.data?.disease
    oriDisease.value = props.data?.oriDisease
    diseaseWorkOrder.value = props.data?.diseaseWorkOrder
    relationDiseaseList.value = props.data?.disease?.diseaseProcessReturnDto?.relationDiseaseList || []
  }
</script>

<style scoped lang="scss">
  .disease-details-popup {
    width: 1538px;
    height: auto;
    min-height: 1556px;
    padding-top: 100px;
    padding-bottom: 60px;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsSendBg.png') no-repeat center;
    background-size: 100% 100%;
    .body-con {
      // padding: 0 37px;
      display: flex;
      justify-content: space-between;
      padding: 0 46px;
      .left {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        width: 1023px;
      }
    }
  }
</style>
