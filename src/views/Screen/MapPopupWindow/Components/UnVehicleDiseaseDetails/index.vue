<!-- 非机动车病害详情(未派单) -->
<template>
  <div class="unvehicle-disease-details-popup">
    <div class="popup-header">
      <PopTitle style="position: absolute; width: 100%" top-10 @handle-close="handleClose">病害线索信息</PopTitle>
      <!-- <SubTitle class="center-title">病害线索信息</SubTitle>
      <div class="close-btn" @click="handleClose">×</div> -->
    </div>
    <div class="body-con">
      <div class="info-section">
        <div class="row-item">
          <span class="label">资产类型:</span>
          <span class="value">{{ resultValue?.assetType || '--' }}</span>
        </div>
        <div class="row-item">
          <span class="label">病害类型:</span>
          <span class="value">{{ resultValue?.diseaseType || '--' }}</span>
        </div>
        <div class="row-item">
          <span class="label">病害发现时间:</span>
          <span class="value">{{ resultValue?.collectTime ? moment(resultValue.collectTime).format('YYYY年MM月DD日HH点mm分') : '--' }}</span>
        </div>
        <div class="row-item">
          <span class="label">病害照片:</span>
          <span class="value">
            <!-- v-if="resultValue?.imgIds" -->
            <ImgShowDisease
              style="width: 400px;height: 218px;"
              :imgWidth="'400px'"
              :imgHeight="'218px'"
              :doc-id="resultValue.imgIds"
              :rect="resultValue?.rect"
              :is-view="true" />
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'UnVehicleDiseaseDetails'
  }
</script>

<script setup>
  import { onMounted, ref, inject, watch } from 'vue'
  import moment from 'moment'
  import PopTitle from '../Components/popTitle/index.vue'
  import SubTitle from '../Components/SubTitle/index.vue'
  import ImgShowDisease from '@/components/ImgShowDisease/index.vue'

  import lib from '@/utils/lib'
  const props = defineProps({
    data: {
      type: Object,
      default: () => {
        return {}
      }
    }
  })
  const handleClose = inject('handleClose')

  const resultValue = ref({}) // 病害详情

  const fetchDetail = () => {
    // console.log('非机动车病害详情-接收到的数据', props.data)
    const id = props.data?.id
    if (!id) return
    lib.api.diseaseApi.getOriDiseaseDetail({ id }).then((res) => {
      if (res.success) {
        // console.log('非机动车病害详情', res.result)
        resultValue.value = res?.result || {}
      } else {
        resultValue.value = {}
      }
    }).catch(() => {
      resultValue.value = {}
    })
  }

  onMounted(() => {
    fetchDetail()
  })
  watch(() => props.data?.id, () => {
    fetchDetail()
  })
</script>

<style scoped lang="scss">  
  .unvehicle-disease-details-popup {
    width: 700px;
    height: auto;
    min-height: 900px;
    padding:0 0 40px 0;
    color: #ffffff;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsNotSentBg.png') no-repeat center;
    background-size: 100% 100%;
    
    .popup-header {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0 37px;
      .center-title {
        flex: 1;
        text-align: center;
        font-size: 22px;
        font-weight: bold;
      }
      .close-btn {
        position: absolute;
        right: 20px;
        top: 10px;
        width: 30px;
        height: 30px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-size: 20px;
        color: #fff;
        &:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      }
    }
    .body-con {
      width: 100%;
      padding: 0 37px;
      margin-top: 100px;
      .info-section {
        display: flex;
        flex-direction: column;
        gap: 30px;
        margin-top: 30px;
        .row-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0;
          .label {
            min-width: 120px;
            color: #95e6ff;
            font-size: 28px;
            font-weight: bold;
            text-align: right;
          }
          .value {
            color: #fff;
            font-size: 28px;
            min-height: 28px;
            word-break: break-all;
            text-align: right;
          }
        }
      }
    }
  }
</style> 