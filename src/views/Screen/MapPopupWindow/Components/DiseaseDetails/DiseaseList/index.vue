<!-- 关联病害线索 -->
<template>
  <div class="DiseaseList">
    <TableCon :is-show-index="true" :table-header="tableHeader" :table-data="tableData" height="400px" row-min-height="123px" />
  </div>
</template>

<script setup lang="jsx">
  import moment from 'moment'

  import ImgCard from '@/components/ImgCard/index.vue'
  import ImgShowDisease from '@/components/ImgShowDisease/index.vue'
  import TableCon from '@/components/TableCon/index.vue'

  import lib from '@/utils/lib'
  const { api, utils } = lib

  const props = defineProps({
    data: {
      type: Array,
      default: () => {
        return []
      }
    }
  })

  const tableHeader = ref([
    {
      label: '病害',
      prop: 'name',
      width: '350px'
    },
    {
      label: '日期',
      prop: 'collectTime',
      width: '350px',
      render: (a, { row }) => {
        if (!row.collectTime) return
        return (
          <>
            <div>{moment(row.collectTime).format('YYYY年MM月DD日')}</div>
            <div>{moment(row.collectTime).format('HH:mm:ss')}</div>
          </>
        )
      }
    },
    {
      label: '病害坐标',
      prop: 'coordinate',
      width: '350px',
      render: (a, { row }) => {
        if (!row.coordinate) return
        const pt = JSON.parse(row.coordinate)
        return (
          <>
            <div>{pt[0]}</div>
            <div>{pt[1]}</div>
          </>
        )
      }
    },
    {
      label: '病害缩略图',
      prop: 'imgIds',
      width: '250px',
      noTooltip: true,
      render: (a, { row }) => {
        return <ImgShowDisease style="width:158px" imgHeight="86px" doc-id={row.imgIds} rect={row.rect} is-view={true} />
      }
    }
  ])

  const tableData = ref([
    // {
    //   name: "裂缝类-线裂",
    //   collectTime: 1721716079500,
    //   coordinate: "[121.5433323,31.20798668]",
    //   imgIds: "10172",
    // },
    // {
    //   name: "裂缝类-线裂",
    //   collectTime: 1721716079500,
    //   coordinate: "[121.5433323,31.20798668]",
    //   imgIds: "10172",
    // },
  ])

  watch(
    () => props.data,
    () => {
      handleData()
    },
    {
      deep: true
    }
  )
  const handleData = () => {
    props.data.forEach((item) => {
      tableData.value.push({
        name: item.diseaseTypeParentName + '-' + item.diseaseType,
        collectTime: item.collectTime,
        coordinate: item.coordinate,
        imgIds: item.imgIds,
        rect: item.rect
      })
    })
  }
</script>
<style lang="scss" scoped>
  .DiseaseList {
    position: relative;
    width: 1080px;
    height: 450px;
    margin: 0 auto; /* 左右边距自动 */
  }
</style>
