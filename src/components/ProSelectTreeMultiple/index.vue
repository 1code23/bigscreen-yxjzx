<template>
  <div class="select-tree-com">
    <el-tree-select
      :suffix-icon="IconDropDown"
      popper-class="select-tree-com-popper-group-3248392i4789324"
      :style="{ width: width }"
      :clearable="clearable"
      v-bind="$attrs"
      :props="defaultProps"
      :check-strictly="checkStrictly"
      :node-key="nodeKey"
      v-model="modelValue"
      multiple
      :data="treeList"></el-tree-select>
  </div>
</template>

<script setup>
  import { onMounted, reactive, ref, watch } from 'vue'

  import IconDropDown from '@/components/IconDropDown/index.vue'

  import lib from '@/utils/lib.ts'
  const { api, utils } = lib
  const props = defineProps({
    clearable: {
      typr: Boolean,
      default: true
    },
    requestApi: {
      type: Function,
      default: () => {}
    },
    initParam: {
      type: Object,
      default: () => {
        return {}
      }
    },
    width: {
      type: String,
      default: '155px'
    },
    defaultProps: {
      type: Object,
      default: () => {
        return {
          children: 'children',
          label: 'name'
        }
      }
    },
    nodeKey: {
      type: String,
      default: 'id'
    },
    id: {
      type: [String, Number, Array],
      default: ''
    },
    name: {
      type: String,
      default: ''
    },
    item: {
      type: Object,
      default: () => {}
    },
    checkStrictly: {
      // 节点是否可选
      type: Boolean,
      default: true
    },
    isResult: {
      type: Boolean,
      default: false
    }
  })
  const modelValue = defineModel('id', {
    type: Array,
    default: () => []
  })

  const treeList = ref([])
  const treeId = ref(null)
  const treeName = ref(null)
  watch(
    () => props.initParam,
    (value, oldValue) => {
      if (!lib.utils.isObjectEqual(value, oldValue)) {
        cancelApi() // 取消接口
        getList()
      }
    },
    {
      deep: true
    }
  )
  let controller = null
  const getList = () => {
    controller = new AbortController()
    const { signal } = controller
    props
      .requestApi(props.initParam, signal)
      .then((res) => {
        if (res.success) {
          if (props.isResult) {
            treeList.value = utils.treeListUtil(res.result)
          } else {
            treeList.value = utils.treeListUtil(res.result.list)
          }
          if (!treeList.value.length) {
            handleChange()
          }
        }
      })
      .catch(() => {})
  }

  const selectValue = ref(null)
  const cancelApi = () => {
    if (!controller) return
    controller.abort()
  }
  onMounted(() => {
    getList()
    // console.log(props.requestApi)
  })
</script>
<style lang="scss">
  .select-tree-com-popper-group-3248392i4789324 {
    background: #052439;
    box-shadow: 0 0 0 2px #01a3fe;
    .el-select-dropdown__item {
      height: 48px;
      font-family: 'Alibaba PuHuiTi';
      font-size: 28px;
      line-height: 48px;
      color: #ffffff;
      &.is-selected {
        color: #00f6ffe0;
      }
    }
    .el-popper__arrow {
      display: none;
    }
    .el-select-dropdown {
      .el-select-dropdown__wrap {
        .el-tree {
          background-color: #052439;
          .el-tree-node__content {
            height: 48px;
            line-height: 48px;
            &:hover {
              background-color: #052439;
            }
            .is-focusable {
              background-color: rgb(1 163 254 / 60%);
            }
            .is-hovering {
              background-color: rgb(1 163 254 / 40%);
            }
          }
        }
      }
    }
    .el-tree-node__content:hover {
      background-color: rgb(1 163 254 / 40%) !important;
    }
    .el-tree-node:focus > .el-tree-node__content {
      background-color: rgb(1 163 254 / 60%) !important;
    }
    .el-select-dropdown__empty {
      font-family: 'Alibaba PuHuiTi';
      font-size: 28px;
      line-height: 48px;
      color: #ffffff;
    }
    .el-tree-node__content > .el-tree-node__expand-icon {
      padding: 4px;
    }
    .el-tree-node__expand-icon {
      font-size: 20px;
    }
  }
</style>

<style scoped lang="scss">
  .select-tree-com {
    // width: 100%;
    // display: inline-block;
    :deep(.el-select) {
      display: auto;
      height: 100%;

      // height: 48px;
      .el-select__wrapper {
        min-height: 70px;
        line-height: 70px;
        background: transparent;
        border-radius: 20px;
        box-shadow: none;
        .el-select__selection {
          display: flex;
          flex-wrap: nowrap;
          max-width: calc(100% - 45px);
          padding-bottom: 2px;
          overflow: auto hidden;
          scroll-behavior: smooth;
          
          // 自定义滚动条样式
          &::-webkit-scrollbar {
            height: 6px;
          }
          &::-webkit-scrollbar-track {
            margin: 0 4px;
            background: rgb(255 255 255 / 10%);
            border-radius: 3px;
          }
          &::-webkit-scrollbar-thumb {
            background: rgb(1 163 254 / 60%);
            border-radius: 3px;
            transition: background 0.2s ease;
            &:hover {
              background: rgb(1 163 254 / 80%);
            }
          }
          
          // 确保滚动条在容器底部显示
          &::-webkit-scrollbar-corner {
            background: transparent;
          }
          .el-select__placeholder {
            font-family: 'Alibaba PuHuiTi';
            font-size: 28px;
            font-style: normal;
            font-weight: 400;
            line-height: 32px;
            color: #ffffff;
            text-align: left;
            text-transform: none;
          }
          .el-select__input-wrapper {
            font-size: 24px;
            color: #ffffff;
            .el-select__input {
              color: #ffffff;
            }
          }

          // 多选标签样式
          .el-tag {
            display: inline-flex;
            flex-shrink: 0;
            align-items: center;
            min-width: 60px;
            max-width: 150px;
            height: 32px;
            padding: 0 8px;
            margin: 2px 4px 2px 0;
            overflow: hidden;
            font-family: 'Alibaba PuHuiTi';
            font-size: 24px !important;
            font-weight: 400;
            line-height: 28px;
            color: #ffffff;
            text-overflow: ellipsis;
            white-space: nowrap;
            background-color: rgb(1 163 254 / 20%);
            border: 1px solid #01a3fe;
            border-radius: 16px;
            .el-tag__content {
              flex: 1;
              overflow: hidden;
              font-size: 24px !important;
              line-height: 28px;
              text-overflow: ellipsis;
            }
            .el-tag__close {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 16px;
              height: 16px;
              margin-left: 6px;
              font-size: 14px;
              color: #ffffff;
              transition: background-color 0.2s ease;
              &:hover {
                background-color: rgb(255 255 255 / 20%);
                border-radius: 50%;
              }
            }
          }

          // 没有数据的情况下
          .is-transparent {
            font-family: 'Alibaba PuHuiTi';
            font-size: 28px;
            color: #ffffff;
          }
        }
        .el-select__suffix {
          position: relative;
          .el-icon,
          .el-select__caret {
            font-size: 32px;
            color: #ffffff;
          }
        }
        
        // 当选中项很多时的样式优化
        &.is-multiple {
          .el-select__selection {
            gap: 2px;
          }
        }
      }
    }
  }
</style>
