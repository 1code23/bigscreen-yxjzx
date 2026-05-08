<template>
  <div class="select-list-com-group">
    <el-select
      :clearable="clearable"
      popper-class="select-list-com-popper-group"
      v-model="selectValue"
      :placeholder="placeholder"
      size="large"
      @change="selectValueChange"
      :style="{ width: width }"
      :suffix-icon="IconDropDown">
      <el-option v-for="item in optionList" :key="item[paramsKey.id]" :label="item[paramsKey.name]" :value="item[paramsKey.id]" />
    </el-select>
  </div>
</template>

<script>
  export default {
    name: 'SelectListGroup'
  }
</script>
<script setup>
  import { onBeforeMount, ref, toRefs } from 'vue'

  import IconDropDown from '../IconDropDown/index.vue'
  const props = defineProps({
    paramsKey: {
      type: Object,
      default: () => {
        return {
          id: 'value',
          name: 'label'
        }
      }
    },
    width: {
      type: String,
      default: '155px'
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
  .select-list-com-popper-group {
    box-shadow: 0 0 0 2px #01a3fe;
    &.is-light {
      background: #052439;
      .el-select-dropdown__item {
        height: 48px;
        font-family: 'Alibaba PuHuiTi';
        font-size: 28px;
        line-height: 48px;
        color: #ffffff;
        &.is-hovering {
          background-color: rgb(1 163 254 / 40%);
        }
        &.is-selected {
          background-color: rgb(1 163 254 / 60%);
        }
      }
      .el-popper__arrow {
        display: none;
      }
    }
  }
</style>
<style scoped lang="scss">
  .select-list-com-group {
    // display: inline-block;
    :deep(.el-select) {
      display: auto;
      height: 48px;
      .el-select__wrapper {
        min-height: 48px;
        line-height: 48px;
        background: #093657;
        border-radius: 20px;

        // background: url('@/assets/images/selectListBg.png') no-repeat center;
        box-shadow: none;
        .el-select__selection {
          .el-select__placeholder {
            font-family: 'Alibaba PuHuiTi';
            font-size: 32px;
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
