<!-- 路格树形控件 -->
<template>
  <div class="pro-select-tree-district">
    <el-tree-select
      clearable
      v-bind="$attrs"
      @change="handleChange"
      :props="defaultProps"
      :check-strictly="checkStrictly"
      node-key="id"
      v-model="treeId"
      :multiple="multiple"
      :collapse-tags="collapseTags"
      :filterable="filterable"
      :data="treeList"
      :show-checkbox="showCheckbox"
      :default-expand-all="defaultExpandAll"></el-tree-select>
  </div>
</template>

<script setup>
  import { onMounted, reactive, ref, watch } from 'vue'

  import lib from '@/utils/lib'
  const { api, utils } = lib
  const props = defineProps({
    multiple: {
      type: Boolean,
      default: false
    },
    collapseTags: {
      type: Boolean,
      default: true
    },
    filterable: {
      type: Boolean,
      default: true
    },
    showCheckbox: {
      // 是否有复选框
      type: Boolean,
      default: false
    },
    defaultExpandAll: {
      type: Boolean,
      default: true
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
      type: [Object, Array],
      default: () => {}
    },
    checkStrictly: {
      // 节点是否可选
      type: Boolean,
      default: false
    },
    width: {
      type: String,
      default: '200px'
    },
    isDefault: {
      // 默认选中第一个节点
      type: Boolean,
      default: true
    },
    list: {
      type: Array,
      default: () => []
    }
  })
  const defaultProps = ref({
    children: 'children',
    label: 'name'
  })
  const treeList = ref([])
  const allTreeList = ref([])
  const treeId = ref(null)
  const treeName = ref(null)
  const treeItem = ref(null)

  // const getList = () => {
  //   api.overviewPageApi.structureResourceList({}).then((res) => {
  //     if (res.success) {
  //       allTreeList.value = res.result.list
  //       treeList.value = utils.treeListUtil(res.result.list)
  //       if (props.isDefault) {
  //         treeId.value = findFirstLeafNode(treeList.value).id
  //         treeName.value = findFirstLeafNode(treeList.value).name
  //         treeItem.value = findFirstLeafNode(treeList.value)
  //       }
  //     }
  //   })
  // }
  const findFirstLeafNode = (treeList) => {
    // 声明一个变量用来存储第一个找到的叶子节点
    let firstLeafNode = null

    // 定义一个递归函数来遍历树
    function traverse(nodeList) {
      for (let i = 0; i < nodeList.length; i++) {
        const node = nodeList[i]

        // 检查当前节点是否有子节点
        if (!node.children || node.children.length === 0) {
          // 如果是第一个叶子节点，记录它并结束遍历
          if (firstLeafNode === null) {
            firstLeafNode = node
            return
          }
        } else {
          // 如果有子节点，则继续遍历子节点
          traverse(node.children)
        }
      }
    }

    // 开始遍历整个树
    traverse(treeList)

    return firstLeafNode
  }
  watchEffect(() => {
    treeId.value = props.id
    allTreeList.value = props.list
    treeList.value = utils.treeListUtil(props.list)
    if (props.isDefault) {
      treeId.value = findFirstLeafNode(treeList.value).id
      treeName.value = findFirstLeafNode(treeList.value).name
      treeItem.value = findFirstLeafNode(treeList.value)
    }
  })
  watch(
    () => treeId.value,
    (value) => {
      treeName.value = props.name
      if (Array.isArray(value)) {
        // 多选
        const arr = []
        const arrItem = []
        value.forEach((item) => {
          allTreeList.value.forEach((itemCon) => {
            if (itemCon.id == item) {
              arr.push(itemCon.name)
              arrItem.push(itemCon)
            }
          })
        })

        treeName.value = arr
        treeItem.value = arrItem
      } else {
        // 单选
        treeItem.value = allTreeList.value.find((item) => item.id == value)
        treeName.value = allTreeList.value.find((item) => item.id == value)?.name
      }
      if (props.isDefault) {
        treeId.value = findFirstLeafNode(treeList.value).id
        treeName.value = findFirstLeafNode(treeList.value).name
        treeItem.value = findFirstLeafNode(treeList.value)
      }
      emits('update:id', treeId)
      emits('update:name', treeName)
      emits('update:item', treeItem)
      emits('selectChange', {
        id: treeId,
        name: treeName,
        item: treeItem
      })
    }
  )
  const emits = defineEmits(['update:id', 'update:name', 'update:item', 'selectChange'])
  const handleChange = (value) => {
    if (!value) {
      emits('update:id', null)
      emits('update:name', null)
      emits('update:item', null)
      emits('selectChange', null)
    }
  }
  onMounted(() => {
    // getList()
  })
</script>

<style scoped lang="scss">
  .pro-select-tree-district {
    display: inline-block;
    width: v-bind(width);
    height: 50%;
    :deep(.el-select) {
      height: 56px;
      .el-select__wrapper {
        min-height: 56px;
        background: url('@/assets/images/selectListBg.png') no-repeat center;
        box-shadow: none;
        .el-select__input-wrapper {
          .el-select__input {
            color: #ffffff;
          }
        }
        .el-select__selection {
          .el-select__placeholder {
            font-family: 'Alibaba PuHuiTi';
            font-size: 28px;
            font-style: normal;
            font-weight: 400;
            line-height: 32px;
            color: #ffffff;
            text-align: center;
            text-transform: none;
          }

          // 没有数据的情况下
          .is-transparent {
            font-family: 'Alibaba PuHuiTi';
            font-size: 28px;
            color: #ffffff;
          }
          .el-select__selected-item {
            .el-tag.el-tag--info {
              background: rgb(255 255 255 / 30%);
              .el-tag__content {
                font-size: 20px;
                color: #ffffff;
              }
              .el-tag__close {
                color: #ffffff;
              }
            }
          }
        }
        .el-select__suffix {
          .el-icon,
          .el-select__caret {
            font-size: 32px;
            color: #ffffff;
          }
        }
      }
    }
  }
</style>
