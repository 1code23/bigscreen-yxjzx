<!-- 下拉列表 -->
<template>
  <div class="select-list-com">
    <el-select
      popper-class="select-list-com-popper-group"
      v-model="optionId"
      :clearable="clearable"
      :multiple="multiple"
      v-bind="$attrs"
      :suffix-icon="IconDropDown">
      <el-option v-for="(item, index) in optionList" :key="index" :label="item[paramsKey.name]" :value="item[paramsKey.id]"></el-option>
    </el-select>
  </div>
</template>

<script setup lang="ts">
  import { onMounted, reactive, ref, watch, watchEffect } from 'vue'

  import IconDropDown from '../IconDropDown/index.vue'

  import lib from '@/utils/lib'
  // const props = defineProps({
  //   requestApi: {
  //     type: Function,
  //     default: () => {}
  //   },
  //   initParam: {
  //     type: Object,
  //     default: () => {
  //       return {}
  //     }
  //   },
  //   clearable: {
  //     type: Boolean,
  //     default: true
  //   },
  //   multiple: {
  //     type: Boolean,
  //     default: false
  //   },
  //   id: {
  //     type: [String, Number, Array],
  //     default: ''
  //   },
  //   name: {
  //     type: String,
  //     default: ''
  //   },
  //   item: {
  //     type: [Object, Array],
  //     default: () => {}
  //   },
  //   paramsKey: {
  //     type: Object,
  //     default: () => {
  //       return {
  //         id: 'id',
  //         name: 'name'
  //       }
  //     }
  //   },
  //   isResultList: {
  //     // 接口返回值是否有list 默认true
  //     type: Boolean,
  //     default: true
  //   },
  //   defaultOneValue: {
  //     // 默认选中第一个
  //     type: Boolean,
  //     default: false
  //   },
  //   dataList: {
  //     // 默认值
  //     type: Array,
  //     default: () => []
  //   }
  // })
  interface ProSelect {
    requestApi: (params: any, signal: AbortSignal) => Promise<any>
    initParam?: Record<string, any>
    clearable?: boolean
    multiple?: boolean
    id?: string | number | Array<string | number>
    name?: string
    item?: Record<string, any> | Array<any>
    paramsKey?: { id: string; name: string }
    isResultList?: boolean
    defaultOneValue?: boolean
    dataList?: Array<any>
  }
  const props = withDefaults(defineProps<ProSelect>(), {
    requestApi: () => Promise.resolve({ success: true, result: [] }),
    initParam: () => ({}),
    clearable: true,
    multiple: false,
    id: '',
    name: '',
    item: () => ({}),
    paramsKey: () => ({ id: 'id', name: 'name' }),
    isResultList: true, // 接口返回值是否有list 默认true
    defaultOneValue: true // 默认选中第一个
  })
  const optionList = ref([])
  const optionId = ref(null)
  const optionName = ref(null)
  const optionItem = ref(null)
  const emits = defineEmits(['update:id', 'update:name', 'update:item', 'SelectChange'])
  watchEffect(() => {
    optionId.value = props.id
  })
  watch(
    () => optionId.value,
    (value) => {
      if (Array.isArray(value)) {
        // 多选
        const arr = []
        const arrItem = []
        value.forEach((item) => {
          optionList.value.forEach((itemCon) => {
            if (itemCon[props.paramsKey.id] == item) {
              arr.push(itemCon.name)
              arrItem.push(itemCon)
            }
          })
        })
        optionName.value = arr
        optionItem.value = arrItem
      } else {
        // 单选
        optionItem.value = optionList.value.find((item) => item[props.paramsKey.id] == value)
        optionName.value = optionList.value.find((item) => item[props.paramsKey.id] == value)?.[props.paramsKey.name]
      }
      emits('update:id', value)
      emits('update:name', optionName.value)
      emits('update:item', optionItem.value)
      emits('SelectChange', optionItem.value)
    }
  )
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
    optionList.value = []
    props
      .requestApi(props.initParam, signal)
      .then((res) => {
        if (res.success) {
          if (props.isResultList) {
            optionList.value = res.result.list
          } else {
            optionList.value = res.result
          }
          // 无值的情况下默认选中第一个值
          if (props.defaultOneValue && (props.id == undefined || props.id === '' || props.id === null)) {
            optionId.value = optionList.value[0][props.paramsKey.id]
          }
        }
      })
      .catch(() => {})
  }
  const cancelApi = () => {
    if (controller) controller.abort()
  }
  onMounted(() => {
    if (props.dataList) {
      optionList.value = props.dataList
    } else {
      getList()
    }
  })
</script>

<style scoped lang="scss">
  .select-list-com {
    display: inline-block;
    width: v-bind(width);
    height: 50%;
    :deep(.el-select) {
      height: 56px;
      .el-select__wrapper {
        min-height: 56px;
        background: url('@/assets/images/selectListBg.png') no-repeat center;
        box-shadow: none;

        // .el-select__selection {
        //   height: 56px;
        // }
        .el-select__input-wrapper {
          height: 56px;
          font-size: 32px;
          .el-select__input {
            height: 56px;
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
