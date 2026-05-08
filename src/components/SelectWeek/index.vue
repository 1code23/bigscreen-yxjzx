<template>
  <div class="select-week-com">
    <!-- @change="$emit('update:value', $event)" -->
    <el-date-picker popper-class="select-week-pop" v-model="modelValue" @change="handleChange" type="week" format="YYYY[年第]ww[周]" placeholder="请选择" />
  </div>
</template>

<script>
  export default {
    name: ''
  }
</script>

<script setup>
  import { onBeforeMount, ref, toRefs } from 'vue'
  const value1 = ref(null)
  const modelValue = ref(null)
  const props = defineProps({
    value: {
      type: String,
      default: ''
    }
  })
  const emit = defineEmits(['update:value'])
  const handleChange = (val) => {
    emit('update:value', val)
  }
  onBeforeMount(() => {
    modelValue.value = props.value
  })
</script>
<style lang="scss">
  .select-week-pop {
    &.is-light {
      background: #052439;
      .el-picker-panel {
        color: #ffffff;
        background: #052439;
        .el-picker-panel__body-wrapper {
          .el-date-picker__header {
            .el-date-picker__prev-btn,
            .el-date-picker__next-btn {
              .el-picker-panel__icon-btn {
                color: #ffffff;
              }
            }
            .el-date-picker__header-label {
              color: #ffffff;
            }
          }
          .el-picker-panel__content {
            tr {
              th {
                color: #ffffff;
              }
            }
            .is-week-mode {
              .el-date-table__row {
                .el-date-table-cell {
                  &:hover {
                    .el-date-table-cell__text {
                      color: yellow;
                    }
                  }
                  .el-date-table-cell__text {
                    font-size: 16px;
                  }
                }
                &:hover {
                  .el-date-table-cell {
                    background-color: rgb(1 163 254 / 40%);
                  }
                }

                // 选中
                &.current {
                  .available {
                    &.in-range {
                      .el-date-table-cell {
                        .el-date-table-cell__text {
                          color: #ffffff;
                        }
                      }
                    }
                    .el-date-table-cell {
                      background-color: rgb(1 163 254 / 60%);
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
</style>
<style scoped lang="scss">
  .select-week-com {
    display: inline-block;
    height: 50%;
    :deep(.el-date-editor.el-input) {
      width: 297px;
      height: 48px;
      line-height: 48px;
      .el-input__wrapper {
        background: transparent;
        box-shadow: 0 0 0 2px #01a3fe;

        // 日期图标
        .el-input__prefix {
          display: none;
        }
        .el-input__inner {
          font-family: 'Alibaba PuHuiTi';
          font-size: 32px;
          font-style: normal;
          font-weight: 400;
          line-height: 32px;
          color: #ffffff;
          text-align: left;
          text-transform: none;
        }

        // 右侧图标
        .el-input__suffix {
          .el-input__suffix-inner {
            .el-icon {
              font-size: 32px;
              color: #ffffff;
            }
          }
        }
      }
    }
  }
</style>
