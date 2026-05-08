<!-- 资产清单 -->
<template>
  <div class="asset-order">
    <PopTitle>资产清单</PopTitle>
    <!-- v-model:activeIndex="activeIndex" -->
    <!-- :is-active-row="true" -->
    <!-- @handle-click-row="handleClickRow"  -->
    <TableCon mt13 :table-header="tableHeader" :table-data="tableData" height="470px" />
  </div>
</template>

<script setup lang="tsx">
  import PopTitle from '../Components/popTitle/index.vue'
  import ImgCard from '@/components/ImgCard/index.vue'
  import TableCon from '@/components/TableCon/index.vue'

  import lib from '@/utils/lib'
  interface assetOrderProps {
    data?: any
  }
  const props = withDefaults(defineProps<assetOrderProps>(), {
    data: null
  })
  const tableHeader = ref([
    {
      label: '资产编码',
      prop: 'code'
    },
    {
      label: '参数',
      prop: 'key'
    },
    {
      label: '资产图片',
      prop: 'imgIds',
      render: (h, { row }) => {
        return <ImgCard width="100px" docId={row.imgIds} />
      }
    }
  ])
  const tableData = ref([])
  const getList = () => {
    const params = {
      params: {
        //  structureResourceId: '27',
        //  professionType: 'sz',
        //  projectId: 58,
        //  assetTypeId: 733,
        //  key: 'area'
        professionType: lib.store().storeScreenOverView.scopeOfInspection.code,
        projectId: lib.store().screen.projectId,
        structureResourceId: props.data.structureResourceId,
        assetTypeId: props.data.assetTypeId,
        key: props.data.key
      }
    }
    lib.api.assetTypeApi.list(params).then((res: any) => {
      if (res.success) {
        tableData.value = res.result.list
      }
    })
  }
  onMounted(() => {
    getList()
  })
</script>

<style scoped lang="scss">
  .asset-order {
    width: 630px;
    height: 680px;
    padding: 0 35px;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsNotSentBg.png') no-repeat center;
    background-size: 100% 100%;
  }
</style>
