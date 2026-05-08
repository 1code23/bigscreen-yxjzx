<template>
  <div class="process-com">
    <div class="process-bg">
      <div class="process-bar">
        <span class="imgIcon"></span>
      </div>
      <div class="process-bar two-bar">
        <span class="imgIcon"></span>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { onBeforeMount, onMounted, reactive, ref, toRefs } from 'vue'
  const props = defineProps({
    totalNum: {
      type: Number,
      default: 0
    },
    performNum: {
      type: Number,
      default: 0
    },
    tailNum: {
      // 跟踪中
      type: Number,
      default: 0
    }
  })
  const { totalNum, performNum, tailNum } = toRefs(props)
  const processwidth = ref(0)
  const processwidthtwo = ref(0)

  onMounted(() => {
    processwidth.value = ((performNum.value / totalNum.value) * 100).toFixed(2) + '%'
    processwidthtwo.value = ((tailNum.value / totalNum.value) * 100).toFixed(2) + '%'
  })
</script>

<style scoped lang="scss">
  .process-com {
    position: relative;
    display: inline-block;

    // width: 781.76px;
    width: 738.76px;
    height: 28.6px;
    background: url('@/assets/ScreenLeft/Components/DiseasePage/DiseasePreview/processComBg.png') no-repeat center;
    .process-bg {
      position: absolute;
      top: 50%;
      width: 724px;
      height: 18px;
      margin-left: 50%;
      background: linear-gradient(270deg, #ff8181 0%, #7d2214 28%, #430000 100%);
      border-radius: 9px;
      transform: translate(-50%, -50%);
      .process-bar {
        position: relative;
        width: v-bind(processwidth);
        height: 100%;
        background: linear-gradient(270deg, #40ffc5 0%, #023c4b 100%);
        border-radius: 9px;
        .imgIcon {
          position: absolute;
          top: 50%;
          right: -26px;
          width: 53.93px;
          height: 53.93px;
          background: url('@/assets/ScreenLeft/Components/DiseasePage/DiseasePreview/processIcon.png') no-repeat center;
          border-radius: 50px;
          transform: translateY(-50%);
        }
      }
      .two-bar {
        position: absolute;
        top: 0;
        width: v-bind(processwidthtwo);
        background: linear-gradient(270deg, #40acff 0%, #03205a 100%);
        .imgIcon {
          background: url('@/assets/ScreenLeft/Components/DiseasePage/DiseasePreview/blueProcessIcon.png') no-repeat center;
        }
      }
    }
  }
</style>
