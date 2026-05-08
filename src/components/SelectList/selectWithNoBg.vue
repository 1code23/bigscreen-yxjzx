<template>
  <div class="select-list-com-one">
    <el-select
      :clearable="clearable"
      popper-class="select-list-com-popper"
      v-model="selectValue"
      :placeholder="placeholder"
      size="large"
      v-bind="$attrs"
      :suffix-icon="IconDropDown"
      @change="selectValueChange"
      :style="{ width: width, height: height }">
      <!-- <el-option v-for="item in optionList" :key="item.value" :label="item.label" :value="item.value" /> -->
      <el-option :disabled="item?.disabled" v-for="item in optionList" :key="item.value" :label="item.label" :value="item.value">
        <span :style="`padding-left: ${item?.level * 10}px;`">
          {{ item.label }}
        </span>
      </el-option>
    </el-select>
  </div>
</template>

<script>
  export default {
    name: ''
  }
</script>
<script setup>
  import { onBeforeMount, ref, toRefs, watch } from 'vue'

  import { ElOption, ElSelect } from 'element-plus'
  import IconDropDown from '../IconDropDown/index.vue'

  const props = defineProps({
    width: {
      type: String,
      default: '155px'
    },
    height: {
      type: String,
      default: '56px'
    },
    optionList: {
      type: Array,
      default: () => []
    },
    placeholder: {
      type: String,
      default: '请选择'
    },
    value: {
      type: String,
      Array,
      default: ''
    },
    clearable: {
      type: Boolean,
      default: true
    }
  })
  const emit = defineEmits(['update:value'])
  const { width, placeholder } = toRefs(props)
  const selectValue = ref(null)

  // const isShowRightIcon = ref(0)
  const selectValueChange = (val) => {
    // if (!value) {
    //   isShowRightIcon.value = 0
    // }
    emit('update:value', val)
  }
  onBeforeMount(() => {
    selectValue.value = props.value
  })

  // 父组件异步更新 v-model:value 时，同步回显
  watch(
    () => props.value,
    (val) => {
      selectValue.value = val
    }
  )

  // watch(
  //   () => props.value,
  //   (value) => {
  //     if (value) {
  //       isShowRightIcon.value = '40px'
  //     } else {
  //       isShowRightIcon.value = 0
  //     }
  //   },
  //   {
  //     immediate: true
  //   }
  // )
</script>
<style lang="scss">
  .select-list-com-popper {
    box-shadow: 0 0 0 2px #01a3fe;
  }
</style>
<style scoped lang="scss">
  .select-list-com-one {
    display: inline-block;
    height: 50%;
    :deep(.el-select) {
      height: 56px;
      .el-select__wrapper {
        min-height: 56px;
        background: transparent;
        border: none;
        border-radius: 10px;
        box-shadow: none;
        .el-select__selection {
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
