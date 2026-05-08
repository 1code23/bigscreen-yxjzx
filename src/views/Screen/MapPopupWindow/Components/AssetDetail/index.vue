<!-- 资产详情 -->
<template>
  <div class="asset-detail">
    <PopTitle>资产详情</PopTitle>
    <SubTitle>基本信息</SubTitle>
    <RowItem class="item" title="资产编码:" :text="itemDetail?.code || '--'"></RowItem>
    <RowItem class="item" title="专业:" :text="itemDetail?.professionType ? lib.utils.getNameByCode(itemDetail.professionType, 'zc_zylx') : '--'"></RowItem>
    <RowItem class="item" title="资产类型:" :text="itemDetail?.assetTypeName || '--'"></RowItem>
    <RowItem class="item" title="所属项目:" :text="itemDetail?.projectName || '--'"></RowItem>
    <RowItem class="item" title="所属道路:" :text="itemDetail?.affiliatedRoadName || '--'"></RowItem>
    <RowItem class="item" title="所属路格:" :text="itemDetail?.structureResourceName || '--'"></RowItem>
    <SubTitle>资产信息</SubTitle>
    <el-scrollbar style="height: 285px">
      <RowItem class="item" v-for="(item, index) in itemDetail?.list" :key="index" :title="`${item.name}:`">
        <template #text>
          <div v-if="item.type == 'enum'">
            {{ item.value ? lib.utils.getNameByCode(item.value, item.dicCode) : '--' }}
          </div>
          <div v-else-if="item.type == 'Img'">
            <ImgCard v-if="item.value" :doc-id="item.value" width="200px" />
            <span v-else>--</span>
          </div>
          <div v-else>{{ item.value || '--' }}{{ item.unit ? lib.utils.getNameByCode(item.unit, 'base_unit') : '' }}</div>
        </template>
      </RowItem>
    </el-scrollbar>
  </div>
</template>

<script setup lang="tsx">
  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'
  import SubTitle from '../Components/SubTitle/index.vue'
  import ImgCard from '@/components/ImgCard/index.vue'

  import lib from '@/utils/lib'
  import { ElScrollbar } from 'element-plus'
  interface assetDetailProps {
    data?: any
  }
  const props = withDefaults(defineProps<assetDetailProps>(), {
    data: null
  })
  const itemDetail: any = ref({})
  const getDetail = () => {
    lib.api.assetTypeApi.get({ id: props.data.id }).then((res: any) => {
      if (res.success) {
        itemDetail.value = res.result
        if (itemDetail.value?.assetFieldExtList) {
          itemDetail.value.list = itemDetail.value.assetFieldExtList.filter((item) => item.type != 'Array')
        } else {
          itemDetail.value.list = []
        }
      }
    })
  }
  onMounted(() => {
    getDetail()
  })
</script>

<style scoped lang="scss">
  .asset-detail {
    width: 600px;
    height: 938px;
    padding: 0 35px;
    background: url('@/assets/MapPopupWindow/AssociatedDiseaseBg.png') no-repeat center;
    background-size: 100% 100%;
    .item {
      background: linear-gradient(125deg, rgb(27 189 201 / 53%) 0%, rgb(14 26 101 / 0%) 100%);
    }
    .bottom-ul {
      color: #ffffff;
      li {
        font-size: 24px;
        .name {
          display: inline-block;
          width: 200px;
          border: 1px solid red;
        }
      }
    }
  }
</style>
