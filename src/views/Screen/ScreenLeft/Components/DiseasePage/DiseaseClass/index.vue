<!--
 * @Author: fuyunzhi 2064721847@qq.com
 * @Date: 2024-05-20 17:25:35
 * @LastEditors: qian
 * @LastEditTime: 2024-07-26 10:53:07
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenLeft\Components\DiseasePage\DiseaseClass\index.vue
 * @Description:
 *
-->
<!-- 病害分类 -->
<template>
  <div class="disease-class-screen-left">
    <XJHeaderCard title="病害分类">
      <template #right>
        <div class="display-flex">
          <ProSelect
            :clearable="false"
            :params-key="paramsKey"
            :default-one-value="true"
            style="width: 200px"
            placeholder="请选择"
            filterable
            v-model:id="searchParam.code"
            :data-list="lib.utils.getListByCode('rwb_xjzy') || []" />
          <SelectListGroup class="groupList" w-290 mt-20 :group-list-select="groupListSelect"></SelectListGroup>
        </div>
      </template>
    </XJHeaderCard>

    <PieEcharts mt104 v-if="!isShow" @handle-click="handleClick" :data="pieDataList"></PieEcharts>
    <BarEcharts mt104 v-if="isShow" @handle-click="handleClick" :click-row-item="clickRowItem" :data-list="pieDataList"></BarEcharts>
  </div>
</template>

<script setup lang="jsx">
  // import { reactive, ref } from 'vue'

  import BarEcharts from './Components/barEcharts.vue'
  import DiseaseClassPie from './Components/diseaseClassPie.vue'
  import PieEcharts from './Components/pieEcharts.vue'
  import ProSelectTree from '@/components/ProSelectTree/index.vue'
  import SelectList from '@/components/SelectList/index.vue'
  import SelectListGroup from '@/components/SelectListGroup/index.vue'
  import SelectYear from '@/components/SelectYear/index.vue'
  import XJHeaderCard from '@/components/XJHeaderCard/index.vue'

  import lib from '@/utils/lib'
  const optionListOne = ref([
    {
      label: '全部',
      value: 'all'
    },
    {
      label: '按周',
      value: 'week'
    }
  ])
  const searchParam = reactive({
    code: lib.utils.getListByCode('rwb_xjzy').length ? lib.utils.getListByCode('rwb_xjzy')[0].code : ''
  })
  const paramsKey = ref({
    name: 'name',
    id: 'code'
  })
  const formData = reactive({
    assetTypeId: 734
  })
  const groupListSelect = ref([
    {
      type: 'SelecTree',
      valueSelectId: '',
      valueSelectName: '',
      width: '260px',
      isResult: false,
      render: () => {
        return (
          <ProSelectTree
            width="260px"
            placeholder="请选择资产类型"
            filterable
            v-model:id={formData.assetTypeId}
            isResult={false}
            request-api={lib.api.assetcApi.typeList}
            initParam={{
              params: {
                markCommonlyUsed: true,
                professionType: searchParam.code
              }
            }}
            onChange={(value) => {
              formData.diseaseTypeId = null
            }}
          />
        )
      }
    }
  ])

  const pieDataList = ref([]) // 饼列表
  const isShow = ref(false) // 为true 显示二级菜单
  const clickRowItem = ref(null) // 点击的数据

  // const defaultCode = ref(lib.utils.getListByCode('jhbh_zylx').length ? lib.utils.getListByCode('jhbh_zylx')[0].code : '')
  const handleClick = (params) => {
    // clickRowItem.value = params
    isShow.value = !isShow.value
    if (isShow.value) {
      clickRowItem.value = pieDataList.value.find((item) => item.name === params.seriesName)
      diseaseTypeAnalysis()
    } else {
      clickRowItem.value = null
      diseaseTypeAnalysis()
    }
  }
  const colorArr = ['#078BFD', '#41F8EE', '#0B5FA9', '#07C2FD']
  // 获取病害分类
  const diseaseTypeAnalysis = () => {
    pieDataList.value = []
    const params = {
      projectIdList: lib.store().screen.projectId ? [lib.store().screen.projectId] : [],
      professionType: searchParam.code,
      diseaseTypeId: clickRowItem.value?.diseaseTypeId,
      assetTypeId: formData.assetTypeId
    }
    lib.api.bigScreenDiseaseApi.diseaseTypeAnalysis(params).then((res) => {
      if (res.success && res.result.list) {
        pieDataList.value = res.result.list.sort((a, b) => {
          return b.count - a.count
        })
      } else {
        pieDataList.value = []
      }
    })
  }
  watch(
    () => formData.assetTypeId,
    () => {
      diseaseTypeAnalysis()
    }
  )
  watch(
    () => searchParam.code,
    (value) => {
      diseaseTypeAnalysis()
    },
    {
      immediate: true
    }
  )

  watch(
    () => lib.store().screen.projectId,
    (value) => {
      diseaseTypeAnalysis()
    },
    {
      immediate: true
    }
  )
</script>

<style scoped lang="scss">
  .disease-class-screen-left {
    height: 594px;
    .groupList {
      background: url('@/assets/images/selectListBg.png') no-repeat center;
      border: none;
    }
  }
</style>
