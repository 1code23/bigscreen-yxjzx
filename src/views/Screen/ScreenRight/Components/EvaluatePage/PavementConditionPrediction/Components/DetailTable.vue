<template>
  <div class="detail-table">
    <TableCon :is-show-index="true" :table-header="tableHeader" :table-data="tableData" height="240px"></TableCon>
  </div>
</template>
<script setup>
  import TableCon from '@/components/TableCon/index.vue'
  const tableHeader = ref([
    {
      label: '路格名称',
      prop: 'name'
    },
    {
      label: 'PCI评级',
      prop: 'grade',
      width: '200px'
    },
    {
      label: '退化至不合格用时',
      prop: 'time',
      width: '150px'
    }
  ])
  const tableData = ref([
    {
      name: '柳杉路（东侧）花木路-张家浜桥南',
      grade: '70',
      time: '1年'
    },
    {
      name: '东建路（北侧）锦绣路-东绣路',
      grade: '70',
      time: '1年'
    },
    {
      name: '东建路（北侧）锦安东路-锦绣路',
      grade: '70',
      time: '1年'
    },
    {
      name: '东建路（南侧）东绣路-锦绣路',
      grade: '70',
      time: '1年'
    }
  ])
</script>
<style lang="scss" scoped>
  .detail-table {
    margin: 19px 0;
  }
</style>
