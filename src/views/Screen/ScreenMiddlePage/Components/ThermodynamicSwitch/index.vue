<!-- 热力图开关 -->
<template>
  <div class="thermodynamic-switch">
    <!-- <div class="title">热力图</div> -->
    <el-switch
      v-model="switchValue"
      class="ml-2"
      inline-prompt
      style="--el-switch-on-color: #00a3e86a; --el-switch-off-color: #002b43; --el-switch-border-color: #00a3e8"
      active-text="卫星地图"
      inactive-text="关闭" />
  </div>
</template>

<script setup>
  import lib from '@/utils/lib'
  const switchValue = ref(false)
  watch(
    () => switchValue.value,
    (value) => {
      if (value) {
        lib.store().screen.mapType = 'BMAP_SATELLITE_MAP'
      } else {
        lib.store().screen.mapType = 'BMAP_NORMAL_MAP'
      }
    }
  )
</script>

<style scoped lang="scss">
  .thermodynamic-switch {
    position: absolute;

    // bottom: -1800px;
    // left: -900px;
    top: 1870px;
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
