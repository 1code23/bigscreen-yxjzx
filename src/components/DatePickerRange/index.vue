<template>
  <div class="date-picker-range">
    <el-date-picker
      effect="customized"
      popper-class="date-picker-range-popper"
      v-model="dateTime"
      type="daterange"
      range-separator="~"
      start-placeholder="开始日期"
      end-placeholder="结束日期"
      v-bind="$attrs"
      :prefix-icon="customPrefix"
      value-format="YYYY-MM-DD" />
  </div>
</template>

<script setup lang="tsx">
  const dateTime = defineModel('dateTime')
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

    // transform: scale(1);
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
<style scoped lang="scss">
  .date-picker-range {
    display: inline-block;
    :deep(.el-date-editor) {
      &.el-input__wrapper {
        width: 550px;
        height: 50px;
        background: #093657;
        border: 2px solid #186797;
        box-shadow: none;
        .el-range-input {
          font-size: 24px;
          color: #ffffff;
        }
      }
      .el-range-separator {
        color: #ffffff;
      }
      .el-range-input {
        width: 45%;
      }
      .el-range__close-icon {
        font-size: 24px;
      }
    }
  }
</style>
