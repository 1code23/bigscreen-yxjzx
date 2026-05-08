<template>
  <div class="table-statistics">
    <!-- <div class="back">
      <img @click="handleClick" src="@/assets/ScreenLeft/Components/DiseasePage/DiseaseClass/back.png" />
    </div> -->
    <TableCon
      mt-20
      :table-header="tableHeader"
      :table-data="dataList"
      :is-active-row="true"
      @handle-click-row="handleClickRow"
      height="540px"
      marginbottom="4px"></TableCon>
  </div>
</template>

<script setup lang="jsx">
  import { reactive, ref } from 'vue'

  import TableCon from '@/components/TableCon/index.vue'

  import lib from '@/utils/lib'
  const props = defineProps({
    dataList: {
      type: Array,
      default: () => []
    }
  })
  const tableHeader = ref([
    {
      label: '病害名称',
      prop: 'diseaseType'
    },
    {
      label: '病害位置',
      prop: 'position',
      noTooltip: true, // 不让显示提示框默认显示
      render: (h, { row, index }) => {
        return [
          <div>
            <div>{row.position}</div>
            <div>{row.road}</div>
          </div>
        ]
      }
    },
    {
      label: '病害等级',
      prop: 'diseaseTypeLevelName',
      noTooltip: true, // 不让显示提示框默认显示
      render: (h, { row, index }) => {
        const red = {
          // 严重
          color: '#FF7777',
          background: 'rgba(72,6,6,0.37)',
          borderRadius: '10px 10px 10px 10px',
          border: '1px solid #FF5050',
          padding: '3px 17px',
          display: 'inline-block'
        }
        const blue = {
          // 一般
          color: '#00A8FF',
          background: 'rgba(3,110,132,0.37)',
          borderRadius: '10px 10px 10px 10px',
          border: '1px solid #50E7FF',
          padding: '3px 17px',
          display: 'inline-block'
        }
        const green = {
          // 轻微
          color: '#00FFB1',
          background: 'rgba(16,128,136,0.37)',
          borderRadius: '10px 10px 10px 10px',
          border: '1px solid #00FFB1',
          padding: '3px 17px',
          display: 'inline-block'
        }
        return [
          <div>
            <div style={row.diseaseTypeLevelName == '重' ? red : row.diseaseTypeLevelName == '轻' ? 'green' : 'blue'}>{row.diseaseTypeLevelName}</div>
          </div>
        ]
      }
    }
  ])

  // const tableData = ref([
  //   {
  //     name: '路面坑塘',
  //     position: '金松路上行',
  //     road: '(黑松路-芳甸路)',
  //     state: '严重',
  //     type: '影响交通'
  //   },
  //   {
  //     name: '纵向裂缝',
  //     position: '锦和路上行',
  //     road: '(黑松路-芳甸路)',
  //     state: '严重',
  //     type: '影响交通'
  //   },
  //   {
  //     name: '横向裂缝',
  //     position: '长柳路上行',
  //     road: '(黑松路-芳甸路)',
  //     state: '轻微',
  //     type: '安全隐患'
  //   },
  //   {
  //     name: '网状裂缝',
  //     position: '明月路下行',
  //     road: '(黑松路-芳甸路)',
  //     state: '严重',
  //     type: '影响交通'
  //   },
  //   {
  //     name: '坑槽',
  //     position: '银融路下行',
  //     road: '(黑松路-芳甸路)',
  //     state: '轻微',
  //     type: '安全隐患'
  //   }
  // ])

  const emits = defineEmits(['handleClick'])

  const handleClick = () => {
    emits('handleClick')
  }
</script>

<style scoped lang="scss">
  .table-statistics {
    padding-top: 10px;
    .back {
      overflow: hidden;
      img {
        float: right;
        cursor: pointer;
      }
    }
  }
</style>
