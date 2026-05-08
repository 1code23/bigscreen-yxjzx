<!-- 路格详情 -->
<template>
  <div class="luge-detail">
    <PopTitle>路格详情</PopTitle>
    <RowItem class="item" title="道路名称:" :text="itemValue?.affiliatedRoadName || '--'"></RowItem>
    <RowItem class="item" title="道格名称:" :text="itemValue?.structureResourceName || '--'"></RowItem>
    <SubTitle>资产信息</SubTitle>
    <el-scrollbar style="height: 330px">
      <ul>
        <li :class="assetActive == index ? 'active' : ''" v-for="(item, index) in infoList" :key="index" @click="handleItem(item, index)">
          <div>
            <div class="top">
              <span class="number">{{ item.sumTotal }}</span>
              <span class="unit">{{ item.unit }}</span>
            </div>
            <div class="bottom">
              <img class="left" src="@/assets/MapPopupWindow/lugeLeft.png" />
              <span class="name">{{ item.name }}</span>
              <img class="right" src="@/assets/MapPopupWindow/lugeRight.png" />
            </div>
          </div>
        </li>
      </ul>
      <div v-show="!infoList.length" class="noDate">暂无数据</div>
    </el-scrollbar>
  </div>
</template>

<script setup lang="tsx">
  import PopTitle from '../Components/popTitle/index.vue'
  import RowItem from '../Components/RowItem/index.vue'
  import SubTitle from '../Components/SubTitle/index.vue'

  import lib from '@/utils/lib'
  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  import { ElScrollbar } from 'element-plus'
  interface LuGeDetailProps {
    data?: any
  }
  const props = withDefaults(defineProps<LuGeDetailProps>(), {
    data: null
  })
  const itemValue: any = ref({})
  const infoList = ref([])
  const assetActive = ref(-1)
  const getDetail = () => {
    const params = {
      structureResourceId: props.data.id,
      professionType: lib.store().storeScreenOverView.scopeOfInspection.code,
      projectId: lib.store().screen.projectId
      // structureResourceId: '27',
      // professionType: 'sz',
      // projectId: 58
    }
    lib.api.assetTypeApi.statisticsStructureResourceAsset(params).then((res: any) => {
      if (res.success) {
        itemValue.value = res.result
        infoList.value = res.result.dataList || []
      }
    })
  }
  // 资产信息选项选中
  const handleItem = (item: any, index: number) => {
    removeDialog('AssetOrder')
    if (assetActive.value == index) {
      assetActive.value = -1
      return
    }
    assetActive.value = index
    createPopWindow(
      'AssetOrder',
      {
        // left: e.pixel.x - 832 + 'px',
        // top: e.pixel.y - 152 + 'px',
        left: '100px',
        top: '0',
        tag: 'AssetOrder'
      },
      Object.assign(item, { structureResourceId: itemValue.value.structureResourceId })
    )
  }
  onMounted(() => {
    getDetail()
  })
  onUnmounted(() => {
    removeDialog('AssetOrder') // 关闭资产详情
  })
</script>

<style scoped lang="scss">
  .luge-detail {
    width: 630px;
    height: 680px;
    padding: 0 35px;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsNotSentBg.png') no-repeat center;
    background-size: 100% 100%;
    .item {
      background: linear-gradient(125deg, rgb(27 189 201 / 53%) 0%, rgb(14 26 101 / 0%) 100%);
    }
    ul {
      li {
        display: inline-block;
        width: 50%;
        padding-bottom: 20px;
        color: #ffffff;
        text-align: center;
        cursor: pointer;
        &.active {
          background: linear-gradient(90deg, rgb(7 150 245 / 0%) 0%, rgb(75 224 255 / 32%) 50%, rgb(7 150 245 / 0%) 100%);
        }
        .top {
          font-family: PangMenZhengDao;
          font-size: 24px;
          font-style: normal;
          font-weight: 400;
          line-height: 67px;
          color: #31e7ff;
          text-transform: none;
          .unit {
            font-size: 20px;
          }
        }
        .bottom {
          .name {
            display: inline-block;
            padding: 0 5px;
            font-family: 'Alibaba PuHuiTi-B';
            font-size: 20px;
            font-style: normal;
            font-weight: 400;
            line-height: 16px;
            color: #ffffff;
            text-align: left;
            text-transform: none;
            vertical-align: middle;
          }
        }
      }
    }
    .noDate {
      font-size: 24px;
      line-height: 200px;
      color: #ffffff;
      text-align: center;
    }
  }
</style>
