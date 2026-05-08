<template>
  <div class="road-type-switch-container">
    <div
      class="road-type-switch-item"
      :class="{ selected: item.selected }"
      v-for="item in roadTypeSwitchList"
      :key="item.id"
      @click="handleRoadTypeSwitch(item)">
      <img :src="lib.utils.getAssetsFile(`ScreenMiddle/EvaluatePage/RoadType/icon${item.id}${item.selected ? 'Selected' : ''}.png`)" class="w36 h31" />
      <div class="road-type-switch-item-name">{{ item.name }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import lib from '@/utils/lib.ts'
  const { screen } = lib.store()

  const roadTypeSwitchList = ref([
    { id: 1, name: '城市道路', roadType: 'city_road', selected: true },
    { id: 2, name: '公路', roadType: 'highway', selected: false }
  ])
  const handleRoadTypeSwitch = (item) => {
    roadTypeSwitchList.value.forEach((_) => {
      _.selected = item.id === _.id
    })
    screen.selectedRoadType = item.roadType
  }
</script>

<style lang="scss" scoped>
  .road-type-switch-container {
    @apply absolute flex flex-col items-center justify-between h160 top-144 left-30 w188;
    .road-type-switch-item {
      @apply w188 h64 bg-cover cursor-pointer font-24 flex items-center pl-23;

      background-image: url('@/assets/ScreenMiddle/EvaluatePage/RoadType/bg.png');
      .road-type-switch-item-name {
        @apply ml-16 font-size-24 font-bold text-#E0FFF2;
      }
      &.selected {
        background-image: url('@/assets/ScreenMiddle/EvaluatePage/RoadType/bgSelected.png');
        .road-type-switch-item-name {
          @apply text-#ffffff;
        }
      }
    }
  }
</style>
