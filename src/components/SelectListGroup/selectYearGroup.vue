<template>
  <div class="select-year-com-group">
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
      default: ''
    }
  })
  const emit = defineEmits(['update:value'])
  const handleChange = (val) => {
    emit('update:value', val)
  }
  const selectValue = ref(new Date().getFullYear() + '')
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
  .select-year-com-group {
    :deep(.el-date-editor--year.el-input) {
      width: v-bind(width);
      height: 48px;
      .el-input__wrapper {
        cursor: pointer;
        background: #093657;
        border-radius: 20px;
        box-shadow: none;
        .el-input__inner {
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
