<template>
  <div class="select-year-month">
    <el-date-picker
      v-bind="$attrs"
      v-model="selectValue"
      :prefix-icon="customPrefix"
      :type="type"
      format="YYYY[年]MM[月]"
      value-format="YYYY-MM"
      placeholder="请选择"
      @change="handleChange" />
  </div>
</template>

<script setup>
  import { ref } from 'vue'
  const props = defineProps({
    width: {
      type: String,
      default: '270px'
    },
    // value: {
    //   type: String,
    //   default: new Date().getFullYear() + ''
    // },
    type: {
      type: String,
      default: 'month'
    }
  })

  const selectValue = defineModel('value')

  // const selectValue = ref(null)
  const emit = defineEmits(['update:value'])
  const handleChange = (val) => {
    emit('update:value', val)
  }
  // const selectValue = ref()
  // onBeforeMount(() => {
  //   selectValue.value = props.value
  // })
  const customPrefix = shallowRef({
    render() {
      return h('p', '')
    }
  })
</script>

<style scoped lang="scss">
  .select-year-month {
    :deep(.el-input) {
      width: v-bind(width);
      height: 56px;
      .el-input__wrapper {
        cursor: pointer;
        background: transparent;
        border-radius: 0;
        box-shadow: none;
        .el-input__inner {
          // padding-left: 40px;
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
    :deep(.el-input__wrapper) {
      width: v-bind(width);
      height: 60px;
      color: #ffffff;
      background-color: transparent;
      border: none;
      box-shadow: none;
      .el-range-separator {
        color: #ffffff;
      }
      .el-range-input {
        font-size: 28px;
        color: #ffffff;
      }
    }
  }
</style>
