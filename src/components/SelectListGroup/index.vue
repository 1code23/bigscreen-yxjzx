<template>
  <div class="select-list-group">
    <template v-for="(item, index) in groupListSelect" :key="index">
      <!-- :column="itemCon"  -->
      <ex-slot v-if="item.render" :render="item.render" :row="item" :index="index" />
      <selectListGroup
        v-else-if="item.type == 'SelectList'"
        :option-list="item.list"
        :params-key="item?.paramsKey"
        :clearable="item?.clearable"
        :width="item.width"
        v-model:value="item['valueSelect']"></selectListGroup>
      <selectYearGroup v-else-if="item.type == 'SelectYear'" :width="item.width" v-model:value="item['valueSelect']"></selectYearGroup>
      <!-- <ProSelectTree v-if="item.type == 'SelecTree'" :width="item.width" filterable v-model:id="item['valueSelectId']" v-model:name="item['valueSelectName']" :is-result="item.isResult" :request-api="item.requestApi"></ProSelectTree> -->
      <span class="line" v-show="index != groupListSelect.length - 1"></span>
    </template>
  </div>
</template>

<script setup>
  import { reactive, ref, toRefs } from 'vue'

  import selectListGroup from './selectListGroup.vue' // 普通下拉
  import selectYearGroup from './selectYearGroup.vue' // 年份

  import lib from '@/utils/lib'
  const props = defineProps({
    groupListSelect: {
      type: Array,
      default: () => {
        return []
      }
    }
  })
  const { groupListSelect } = toRefs(props)
  const exSlot = (props, context) => {
    const params = {
      row: props.row,
      index: props.index
    }
    if (props.column) params.column = props.column
    return props.render(h, params)
  }
  exSlot.props = {
    row: Object,
    render: Function,
    index: Number,
    numIndex: [Number, String],
    column: {
      type: Object,
      default: null
    }
  }
</script>

<style scoped lang="scss">
  .select-list-group {
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;

    // width: 668px;
    height: 60px;
    padding: 0 20px;
    font-family: 'Source Han Sans CN';
    font-size: 32px;
    font-style: normal;
    font-weight: 400;
    line-height: 60px;
    color: #ffffff;
    text-align: left;
    text-transform: none;
    background: #093657;
    border: 2px solid #186797;
    border-radius: 10px;
    .line {
      height: 32px;
      border: 1px solid #186797;
    }
  }
</style>
