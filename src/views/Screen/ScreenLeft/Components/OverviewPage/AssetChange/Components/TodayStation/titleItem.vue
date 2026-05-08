<template>
  <div :class="`today-station-title-item ${dataIndex == tabIndex ? 'active' : ''}`">
    <div class="item-left">
      <img :src="lib.utils.getAssetsFile(`ScreenLeft/Components/OverviewPage/${iconList[dataIndex]}.png`)" />
    </div>
    <div class="item-right">
      <div class="right-top">
        <span style="font-size: 40px;">{{ formatCount(dataItem?.count) }}</span>
        <span class="unit">{{ getUnit(dataItem?.name) }}</span>
      </div>
      <div class="right-bottom">
        {{ dataItem?.name }}
      </div>
    </div>
  </div>
</template>

<script setup lang="tsx">
  import lib from '@/utils/lib'
  interface TitleItemProps {
    dataItem: Object
    dataIndex: Number
    tabIndex: Number
  }
  const props = withDefaults(defineProps<TitleItemProps>(), {
    dataItem: null,
    dataIndex: null,
    tabIndex: null
  })
  const iconList = ref({
    0: 'blueJob',
    1: 'greenJob',
    2: 'yellowJob'
  })

  // 格式化数字
  const formatCount = (count) => {
    if (!count || count === 0) return '0'
    const num = Number(count)
    
    // 如果是里程数据，转换为公里（去除小数）
    if (isMileageData(props.dataItem?.name)) {
      return (num / 1000).toFixed(2)
    }
    
    // 非里程数据，按原逻辑处理
    if (num >= 10000) {
      return (num / 10000).toFixed(2) + '万'
    } 
    return num.toString()
  }

  // 判断是否为里程数据
  const isMileageData = (name) => {
    return name && name == ('今日巡检里程')
  }

  // 根据名称返回对应单位
  const getUnit = (name) => {
    if (name && isMileageData(name)) {
      return 'KM'
    }
    return '条'
  }
</script>

<style scoped lang="scss">
  .today-station-title-item {
    display: inline-block;
    display: flex;
    width: 263px;
    height: 137px;
    padding-top: 33px;
    color: #ffffff;
    // cursor: pointer;
    background: url('@/assets/ScreenLeft/Components/OverviewPage/titleTabBg.png') no-repeat center;
    &.active {
      // background: linear-gradient(180deg, rgb(0 76 100 / 0%) 0%, #00b7ef 100%);
    }
    .item-left {
      padding-right: 5px;
      padding-left: 25px;
    }
    .item-right {
      text-align: center;
      .right-top {
        font-family: PangMenZhengDao;
        font-size: 50px;
        font-style: normal;
        font-weight: 400;
        color: #00f6ff;
        text-transform: none;
        .unit {
          font-family: 'Source Han Sans CN', 'Source Han Sans CN';
          font-size: 24px;
          font-style: normal;
          font-weight: bold;
          color: #ffffff;
          text-align: left;
          text-transform: none;
        }
      }
      .right-bottom {
        font-family: 'Source Han Sans CN', 'Source Han Sans CN';
        font-size: 24px;
        font-style: normal;
        font-weight: bold;
        color: #ffffff;
        text-align: left;
        text-transform: none;
      }
    }
  }
</style>
