<template>
  <div class="month-year-com">
    <div class="evaluate-month" v-if="isShow">
      <div class="title">病害筛选</div>
      <SelectList
        style="margin-top: 2px;"
        width="290px"
        ml-20
        placeholder="请选择资产标准类型"
        :clearable="false"
        v-model:value="formData.assetStandardConfigId"
        :option-list="assetStandardConfigList" />
      <ProSelectTree
        width="290px"
        ml-5
        placeholder="请选择资产类型"
        filterable
        :clearable="true"
        default-expand-all
        v-model:id="formData.assetTypeId"
        :is-result="false"
        :check-strictly="false"
        :init-param="{
          params: {
            markCommonlyUsed: true,
            projectId: lib.store().screen.projectId,
            assetStandardConfigId: formData.assetStandardConfigId
          }
        }"
        :request-api="lib.api.assetcApi.typeList"
        @change="handleassetType" />
      <ProSelectTreeMultiple
        filterable
        width="290px"
        placeholder="请选择病害类型"
        v-model:id="formData.diseaseTypeids"
        :is-result="true"
        :init-param="{
          projectId: lib.store().screen.projectId,
          professionType: 'sz',
          assetTypeId: formData.assetTypeId
        }"
        :check-strictly="false"
        :check-on-click-node="true"
        :request-api="lib.api.inspectionPlanApi.diseaseTypeList" />
      <SelectYearMonth
        width="400px"
        mt-5
        :clearable="false"
        type="monthrange"
        v-model:value="formData.yearMonthValue"
        start-placeholder="开始月份"
        end-placeholder="结束月份"></SelectYearMonth>
    </div>
  </div>
</template>

<script setup>
  import { onMounted, reactive, ref, nextTick, watch, watchEffect } from 'vue'
  import moment from 'moment'

  import ProSelectTree from '@/components/ProSelectTree/index.vue'
  import SelectList from '@/components/SelectList/selectWithNoBg.vue'
  import SelectYear from '@/components/SelectYear/selectWithNoBg.vue'
  import SelectYearMonth from '@/components/SelectYearMonth/index.vue'
  import ProSelectTreeMultiple from '@/components/ProSelectTreeMultiple/index.vue'

  import lib from '@/utils/lib'
  import { useBus } from '@/utils/bus'
  const { registerMethod, callMethod } = useBus()
  const formData = ref(lib.store().storeScreenDiseasePageStore.formDataTop)
  
  // 初始化 assetStandardConfigId 字段
  if (!formData.value.assetStandardConfigId) {
    formData.value.assetStandardConfigId = null
  }
  
  // 资产标准类型列表
  const assetStandardConfigList = ref([])

  // 资产标准类型默认选中第一个（仅当当前未选择时）
  const setDefaultAssetStandardConfigIdIfNeeded = () => {
    const cur = formData.value.assetStandardConfigId
    // 用户已选择/已有值时不覆盖
    if (cur !== null && cur !== undefined && cur !== '') return
    const first = assetStandardConfigList.value?.[0]
    if (first && first.value !== undefined) {
      formData.value.assetStandardConfigId = first.value
    }
    console.log('first---', formData.value.assetStandardConfigId)
  }
  
  // 获取资产标准类型列表
  const getAssetStandardConfigList = async () => {
    const projectId = lib.store().screen.projectId
    if (!projectId) {
      assetStandardConfigList.value = []
      formData.value.assetStandardConfigId = null
      return
    }
    try {
      const res = await lib.api.assetcApi.list({
        params:{
          standardType:"project_standard",
          projectId:projectId
        }
      })
      if (res.success && res.result&&res.result.list) {
        assetStandardConfigList.value = res.result.list.map((item) => ({
          value: item.id,
          label: item.name
        }))
        setDefaultAssetStandardConfigIdIfNeeded()
      } else {
        assetStandardConfigList.value = []
        formData.value.assetStandardConfigId = null
      }
    } catch (error) {
      console.error('获取资产标准类型列表失败:', error)
      assetStandardConfigList.value = []
      formData.value.assetStandardConfigId = null
    }
  }
  
  // 监听资产标准类型变化，实现联动
  watch(
    () => formData.value.assetStandardConfigId,
    (newVal, oldVal) => {
      if (newVal !== oldVal) {
        // 清空资产类型和病害类型
        formData.value.assetTypeId = null
        formData.value.diseaseTypeId = null
        formData.value.diseaseTypeids = []
      }
    }
  )
  
  const handleassetType = (value) => {
    console.log('value---', value)
    formData.value.diseaseTypeId = null
    formData.value.diseaseTypeids = []
  }
  onMounted(async () => {
    await getAssetStandardConfigList()
    // await getAssetTypeList()
  })
  const assetTypeId = ref('')
  /**
   * 获取资产类型列表
   */
  const getAssetTypeList = async () => {
    if(!formData.value.assetStandardConfigId){
      return
    }
    const res = await lib.api.assetcApi.typeList({
      params: {markCommonlyUsed: true,
      professionType: 'sz',
      assetStandardConfigId: formData.value.assetStandardConfigId,
      projectId: lib.store().screen.projectId}
    })
    const assetTypeList = res?.result?.list
    assetTypeId.value = assetTypeList.find((item) => item.name === '沥青混凝土面层')?.id || assetTypeList[0]?.id
  }
  registerMethod(lib.busEnum.设置病害资产类型, async () => {
    // 若资产类型未就绪则先拉取，确保可用
    if (!assetTypeId.value) {
      await getAssetTypeList()
    }
    console.log('assetTypeId.value---', assetTypeId.value)
    formData.value.assetTypeId = assetTypeId.value || ''
  })
  const isShow = ref(true)
  watch(
    () => lib.store().screen.projectId,
    async (value) => {
      isShow.value = false
      await nextTick()
      isShow.value = true
      formData.value.assetStandardConfigId = null
      formData.value.assetTypeId = null
      formData.value.diseaseTypeId = null
      formData.value.diseaseTypeids = []
      await getAssetStandardConfigList()
    }
  )
  watchEffect(()=>{
    if(formData.value.diseaseTypeids===null){
      formData.value.diseaseTypeids=[]
    }
  })
</script>

<style scoped lang="scss">
  .month-year-com {
    position: absolute;
    top: 0;
    top: 25px;
    left: 100px;
    left: 50%;
    color: #ffffff;
    transform: translateX(-50%);
    .evaluate-month {
      position: relative;
      display: flex;
      width: 1664px;
      height: 70px;
      background: url('@/assets/ScreenMiddlePage/diseaseSelectBg.png') no-repeat;
      background-size: 100% 100%;
      .title {
        height: 70px;
        margin-left: 80px;
        font-family: 'Source Han Sans CN';
        font-size: 34px;
        font-style: normal;
        font-weight: bold;
        line-height: 70px;
        color: #ffffff;
      }
    }
  }
</style>
