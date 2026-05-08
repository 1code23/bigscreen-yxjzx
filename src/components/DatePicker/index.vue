<template>
  <div class="date-picker-container">
    <el-date-picker
      v-model="date"
      v-bind="$attrs"
      :type="type"
      popper-class="date-picker-range-popper"
      value-format="YYYY-MM-DD"
      format="YYYY-MM-DD"
      placeholder="请选择日期"
      :prefix-icon="customPrefix"
      teleported
      @change="handleChange" />
  </div>
</template>

<script setup>
  defineOptions({
    name: 'DatePicker'
  })
  defineProps({
    type: {
      type: String,
      default: 'date'
    }
  })
  const date = defineModel()
  const emits = defineEmits(['change'])
  const handleChange = () => {
    emits('change', date)
  }
  const customPrefix = shallowRef({
    render() {
      return h('p', '')
    }
  })
</script>
<style lang="scss">
  .date-picker-range-popper {
    background: #093657;
    border: 1px solid #186797;
    box-shadow: none;

    // :deep(.el-popper.is-light) {
    //   background: #093657;
    // }
    &.is-light {
      background: #093657;
      .el-picker-panel {
        position: absolute;
        top: 170px;
        left: 40px;
        color: #ffffff;
        transform: scale(2);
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
    .el-picker-panel {
      line-height: 40px;
      color: #ffffff;
      background: #093657;
      .el-picker-panel__body-wrapper {
        .el-picker-panel__body {
          .el-date-range-picker__time-header {
            .el-date-range-picker__editors-wrap {
              .el-date-range-picker__time-picker-wrap {
                .el-date-range-picker__editor {
                  font-size: 18px;
                  .el-input__wrapper {
                    background: transparent;
                    .el-input__inner {
                      color: #ffffff;
                    }
                  }
                }
              }
            }
          }
          .el-date-range-picker__content {
            .el-date-range-picker__header {
              .el-picker-panel__icon-btn {
                font-size: 18px;
                color: #ffffff;
              }
              div {
                font-size: 20px;
              }
            }
            .el-date-table {
              th {
                color: #efefef;
              }
              .el-date-table__row {
                .available {
                  .el-date-table-cell {
                    .el-date-table-cell__text {
                      font-size: 16px;
                    }
                  }
                }
                .in-range {
                  color: #000000;
                }
              }
            }
          }
        }
      }
    }
    .el-picker-panel__footer {
      background: #093657;
      .el-button {
        &.is-text {
          span {
            color: #ffffff;
          }
        }
      }
    }
  }
</style>
<style lang="scss" scoped>
  .date-picker-container {
    position: absolute;
    display: inline-block;
    width: 335px;
    height: 56px;
    :deep(.el-date-editor.el-input, .el-date-editor.el-input__wrapper) {
      width: 335px;
      height: 56px;
      .el-input__wrapper {
        text-align: center;
        background: url('@/assets/images/selectListBg.png') no-repeat center;
        box-shadow: none;
        .el-input__inner {
          font-family: 'Source Han Sans CN';
          font-size: 32px;
          font-style: normal;
          font-weight: 400;
          line-height: 0px;
          color: #ffffff;
          text-align: center;
          text-transform: none;
        }
      }
    }

    // right: 10px;

    // // float: left;
    // width: 150px;
    // height: 20px;

    // // margin-top: -57px;
    // // margin-left: 320px;
    // color: #8dd8ff;
    // :deep(.el-input__inner) {
    //   margin-left: -5px;
    //   color: #8dd8ff;
    // }
    // :deep(.el-input__wrapper) {
    // background-color: transparent !important;
    // border: 1px solid #47b7ff;
    // box-shadow: none;
    // }

    // :deep(.el-input__prefix) {
    //   color: #8dd8ff;
    // }
  }
</style>
