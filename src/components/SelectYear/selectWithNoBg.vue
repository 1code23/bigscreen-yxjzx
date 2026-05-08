<template>
  <div class="select-year-no-bg">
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
      @focus="handleOpen"
      @blur="handleClose" />
    <div class="arrows" :class="{ open: isOpen }"></div>
  </div>
</template>

<script setup>
  import { onBeforeMount, ref } from 'vue'

  const props = defineProps({
    width: {
      type: String,
      default: '230px'
    },
    value: {
      type: String,
      default: new Date().getFullYear() + ''
    }
  })
  const emit = defineEmits(['update:value'])
  const isOpen = ref(false)
  const handleChange = (val) => {
    emit('update:value', val)
    isOpen.value = false
  }
  const handleOpen = () => {
    isOpen.value = true
  }
  const handleClose = () => {
    isOpen.value = false
  }
  const selectValue = ref()
  onBeforeMount(() => {
    selectValue.value = props.value
  })
</script>

<style scoped lang="scss">
  .select-year-no-bg {
    position: relative;
    .arrows {
      position: absolute;
      top: 9px;
      left: 165px;
      width: 46px;
      height: 36px;
      background: url('@/assets/images/selectArrows.png') no-repeat center;
      background-size: 100% 100%;
      transition: transform 0.3s ease; // 添加过渡动画
      &.open {
        transform: rotate(180deg); // 箭头向上
      }
    }
    :deep(.el-date-editor--year.el-input) {
      width: v-bind(width);
      height: 56px;
      .el-input__wrapper {
        cursor: pointer;

        // background: url('@/assets/images/selectListBg.png') no-repeat center;
        background: none;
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
        .el-input__prefix {
          display: none;
        }
      }
    }
  }
</style>
