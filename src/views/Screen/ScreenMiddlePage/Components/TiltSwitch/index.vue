<!-- cim地图切换 -->
<template>
  <div class="cim-switch">
    <el-switch
      v-model="switchValue"
      class="ml-2"
      inline-prompt
      style="

--el-switch-on-color: #00a3e86a; --el-switch-off-color: #002b43; --el-switch-border-color: #00a3e8"
      active-text="不倾斜"
      inactive-text="倾斜" />
  </div>
</template>

<script setup>
  import { watch, computed } from 'vue'
  import lib from '@/utils/lib'
  
  // 从 store 获取 tilt 值并创建双向绑定
  const switchValue = computed({
    get: () => lib.store().screen.tilt,
    set: (value) => {
      lib.store().screen.tilt = value
    }
  })
</script>

<style scoped lang="scss">
  .cim-switch {
    position: absolute;
    top: 1700px;
    left: 100px;
    color: #ffffff;
    .title {
      left: 0;
      height: 80px;
      padding-left: 20px;
      font-family: 'Alibaba PuHuiTi';
      font-size: 36px;
      font-style: normal;
      font-weight: 400;
      color: #ffffff;
      text-transform: none;
    }
    :deep(.el-switch) {
      &.is-checked {
        .el-switch__core .el-switch__action {
          left: calc(100% - 48px);
        }
        .el-switch__core .el-switch__inner {
          padding: 0 calc(36px + 2px) 0 4px;
          .is-text {
            color: #ffffff;
          }
        }
      }
      .el-switch__core {
        width: 200px;
        height: 60px;

        // border:1px solid red;
        border-radius: 50px;
        .el-switch__inner {
          height: auto;
          padding: 0 4px 0 calc(36px + 2px);
          .is-text {
            font-family: 'Alibaba PuHuiTi';
            font-size: 36px;
            font-style: normal;
            font-weight: 400;
            line-height: 56px;
            color: #90b3c6;
            text-align: center;
            text-transform: none;
          }
        }
        .el-switch__action {
          left: 10px;
          width: 38px;
          height: 38px;
          background-color: #00a3e8;
        }
      }
    }
  }
</style>
