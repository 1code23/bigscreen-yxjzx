<template>
  <div class="top-con-disease-page">
    <ul>
      <li :class="`${index === activeIndex ? 'active' : ''}`" v-for="(item, index) in tabList" :key="index" @click="handleClick(item, index)">
        {{ item.name }}
      </li>
    </ul>
  </div>
</template>

<script>
  export default {
    name: ''
  }
</script>
<script setup>
  import { ref } from 'vue'
  const tabList = ref([
    {
      name: '市政',
      code: 'shizheng'
    },
    {
      name: '绿化',
      code: 'lvhua'
    },
    {
      name: '环卫',
      code: 'huanwei'
    },
    {
      name: '排水',
      code: 'paishui'
    }
  ])

  const activeIndex = ref(-1)
  const activeItem = ref(null)
  // 点击事件
  const handleClick = (item, index) => {
    if (index == activeIndex.value) {
      activeIndex.value = -1
      return
    }
    activeIndex.value = index
    activeItem.value = item
  }
</script>

<style scoped lang="scss">
  .top-con-disease-page {
    width: 1225px;
    position: absolute;
    left: 50%;
    top: 68px;
    transform: translateX(-50%);
    ul {
      display: flex;
      justify-content: space-between;
      li {
        width: 274px;
        height: 82px;
        font-family: PangMenZhengDao;
        font-size: 48px;
        font-style: normal;
        font-weight: 400;
        line-height: 82px;
        color: #ffffff;
        text-align: center;
        text-transform: none;
        cursor: pointer;
        background: url('@/assets/ScreenMiddle/DiseasePage/itemBg.png') no-repeat center;
        &.active {
          background: url('@/assets/ScreenMiddle/DiseasePage/itemBgActive.png') no-repeat center;
        }
      }
    }
  }
</style>
