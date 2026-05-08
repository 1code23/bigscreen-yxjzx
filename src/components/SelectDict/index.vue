<!-- 选择器 用于字典字段-->
<template>
  <div style="display: inline-block; width: 100%" class="select-dict-com">
    <el-select
      popper-class="select-list-com-popper-group"
      v-if="!isView"
      v-bind="$attrs"
      @change="handleChange"
      v-model="code"
      :placeholder="`请选择${placeText}`"
      :multiple="multiple"
      :collapse-tags="collapseTags"
      :filterable="filterable">
      <template v-for="(item, index) in dictStore.dictMap[dictName]" :key="index">
        <el-option :label="item.name" :value="item.code"></el-option>
      </template>
    </el-select>
    <span v-else>
      {{ lib.utils.getNameByCode(code, dictName) }}
    </span>
  </div>
</template>

<script setup>
  import lib from '@/utils/lib.ts'
  const dictStore = lib.store().storeDictionary
  const props = defineProps({
    isView: {
      type: Boolean,
      default: false
    },
    dictName: {
      type: String,
      default: ''
    },
    placeText: {
      type: String,
      default: ''
    },
    currentCode: {
      type: [String, Array],
      default: ''
    },

    multiple: {
      type: Boolean,
      default: false
    },
    collapseTags: {
      type: Boolean,
      default: false
    },
    filterable: {
      type: Boolean,
      default: true
    }
  })
  const emits = defineEmits(['selectChange'])
  const code = defineModel('currentCode')

  const handleChange = (val) => {
    emits('selectChange', val)
  }
</script>
<style lang="scss" scoped>
  .select-dict-com {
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
