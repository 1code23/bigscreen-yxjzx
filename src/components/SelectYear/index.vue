<template>
  <div class="select-year-com">
    <el-date-picker
      v-model="selectValue"
      type="year"
      @change="handleChange"
      v-bind="$attrs"
      format="YYYY[年]"
      value-format="YYYY"
      :clearable="false"
      :editable="false"
      placeholder="请选择年份"
      :prefix-icon="customPrefix" />
  </div>
</template>

<script setup>
  import { onBeforeMount, ref } from 'vue'

  const props = defineProps({
    width: {
      type: String,
      default: '270px'
    },
    value: {
      type: String,
      default: new Date().getFullYear() + ''
    }
  })
  const emit = defineEmits(['update:value'])
  const handleChange = (val) => {
    emit('update:value', val)
  }
  const selectValue = ref()
  onBeforeMount(() => {
    selectValue.value = props.value
  })
  const customPrefix = shallowRef({
    render() {
      return h('p', '')
    }
  })
</script>

<style scoped lang="scss">
  .select-year-com {
    :deep(.el-date-editor--year.el-input) {
      width: v-bind(width);
      height: 56px;
      .el-input__wrapper {
        cursor: pointer;
        background: url('@/assets/images/selectListBg.png') no-repeat center;
        border-radius: 0;
        box-shadow: none;
        .el-input__inner {
          padding-left: 40px;
          font-family: 'Source Han Sans CN';
          font-size: 30px;
          font-style: normal;
          font-weight: 400;
          color: #ffffff;
          text-align: left;
          text-transform: none;
          cursor: pointer;
        }
      }
    }
  }
</style>
