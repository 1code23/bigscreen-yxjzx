<!-- 资产类型 -->
<template>
  <div class="asset-type-over-view-page" :style="`${!listValue.length ? 'padding:0' : ''}`">
    <div class="top-header" v-if="listValue.length">
      <span class="bg-icon"></span>
      <span class="header-text">连续资产</span>
    </div>
    <ul>
      <li :class="`${activeIndex == index ? 'active' : ''}`" v-for="(item, index) in listValue" :key="index" @click="handleClickLi(item, index)">
        <img :src="lib.utils.getAssetsFile(`ScreenLeft/Components/OverviewPage/AssetType/${item.icon}.png`)" />
        <span class="name">{{ item.name }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup>
  import icon1 from '@/assets/ScreenLeft/Components/OverviewPage/AssetType/icon1.png'
  import icon2 from '@/assets/ScreenLeft/Components/OverviewPage/AssetType/icon2.png'
  import icon3 from '@/assets/ScreenLeft/Components/OverviewPage/AssetType/icon3.png'
  import icon4 from '@/assets/ScreenLeft/Components/OverviewPage/AssetType/icon4.png'
  import icon5 from '@/assets/ScreenLeft/Components/OverviewPage/AssetType/icon5.png'
  import icon6 from '@/assets/ScreenLeft/Components/OverviewPage/AssetType/icon6.png'
  import icon7 from '@/assets/ScreenLeft/Components/OverviewPage/AssetType/icon7.png'

  // import { gcj02tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
  import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
  import lib from '@/utils/lib'
  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  const activeIndex = ref(0)
  const szList = ref([])
  const lhList = ref([])
  const psList = ref([])
  const paramsList = ref({
    sz: [
      {
        codes: [1002, 1003, 1004, 1005, 1006, 1007, 1008, 1009, 1010],
        icon: 'icon1',
        popIcon: icon1,
        name: '标志标牌'
      },
      {
        codes: [751],
        icon: 'icon2',
        popIcon: icon2,
        name: '道路井盖'
      },
      {
        codes: [1740],
        icon: 'icon3',
        popIcon: icon3,
        name: '垃圾箱'
      }
    ],
    lh: [],
    hw: [],
    ps: [
      {
        codes: [764],
        icon: 'icon4',
        popIcon: icon4,
        name: '边沟'
      },
      {
        codes: [765],
        icon: 'icon5',
        popIcon: icon5,
        name: '排水沟'
      },
      {
        codes: [766],
        icon: 'icon6',
        popIcon: icon6,
        name: '截水沟'
      },
      {
        codes: [774],
        icon: 'icon7',
        popIcon: icon7,
        name: '雨水口'
      }
    ]
  })
  const listValue = ref([])

  // 撒点
  const setPoint = (data, icon) => {
    const points = data
      .filter((item) => item.coordinate)
      .map((data) => {
        if (data.coordinate) {
          const coordinate = JSON.parse(data.coordinate)[0]
          const bd = gcj02tobd09(coordinate[0] * 1, coordinate[1] * 1)
          return {
            type: 'Feature',
            geometry: {
              type: 'Point',
              coordinates: coordinate
            },
            properties: {
              data
            }
          }
        }
      })

    lib.bmap.add({
      mapType: 'BCluster',
      tag: lib.enums.TagEnum.AssetTypePoint,
      options: {
        clusterMinPoints: 2,
        clusterMaxZoom: 16,
        clusterRadius: 120,
        updateRealTime: true,
        fitViewOnClick: true,
        waitTime: 2000,
        renderClusterStyle: {
          type: Cluster.ClusterRender.DOM,
          inject: (props) => {
            let div = document.createElement('div')
            //   div.innerHTML = `
            // <div class="ripple-container">
            //   <div class="circle">${props.pointCount}</div>
            //   <div class="ripple"></div>
            //   <div class="ripple"></div>
            //   <div class="ripple"></div>
            // </div>
            // `
            div.innerHTML = `<div class="ripple-container">
            <div class="${props.pointCount < 10 ? 'green' : props.pointCount < 100 ? 'orange' : 'red'}">${props.pointCount}</div>
          </div>`
            return div
          }
        },
        renderSingleStyle: {
          type: Cluster.ClusterRender.WEBGL,
          style: {
            width: 32,
            height: 32,
            // icon: ['match', ['get', 'oriDiseaseTypeLevelName'], '轻', DiseaseIcon1, '中', DiseaseIcon2, '重', DiseaseIcon3, DiseaseIcon]
            icon: icon
          }
          // type: Cluster.ClusterRender.DOM,
          // inject: (props) => {
          //   let div = document.createElement('div')
          //   const { assetTypeId } = props.data
          //   let icon
          //   listValue.value.forEach((item) => {
          //     if (item.codes.includes(assetTypeId)) {
          //       icon = item.popIcon
          //     }
          //   })
          //   console.log(listValue.value, icon, assetTypeId, 'Qqqqqqqqqqqq')
          //   div.innerHTML = `<img src="${icon}"/>`
          //   return div
          // }
        }
      },
      layerData: points,
      onClick: (e) => {
        removeDialog('AssetDetail')
        const { id, data } = e.properties
        if (!e.isCluster) {
          createPopWindow(
            'AssetDetail',
            {
              tag: 'AssetDetail',
              left: '50px',
              top: '0',
              zIndex: 99999
            },
            data
          )
          //   const { id, data } = e.properties
          //   createPopWindow(
          //     'DiseaseDetails', // DiseaseDetailsNotSent 未派单 DiseaseDetailsSend 派单
          //     {
          //       tag: 'DiseaseDetails',
          //       left: '50px',
          //       top: '200px',
          //       zIndex: 99999
          //     },
          //     data
          //   )
        }
      }
    })
  }
  const setLine = (list) => {
    const arr = list.filter((item) => item?.coordinate)
    // 画段
    arr.forEach((_) => {
      if (_.coordinate) {
        let arr = JSON.parse(_.coordinate)
        let arrBaidu = []
        arr.map((item) => {
          arrBaidu.push(gcj02tobd09(item[0], item[1]))
        })
        _.coordinateBaidu = JSON.stringify(arrBaidu)
      }
    })
    const lineData = []
    arr.forEach((_) => {
      if (_.coordinate) {
        const lineItem = {
          type: 'Feature',
          item: _,
          geometry: {
            type: 'LineString',
            coordinates: JSON.parse(_.coordinateBaidu)
          },
          properties: {
            name: 'project' + parseInt(_.projectId % 4)
          }
        }
        lineData.push(lineItem)
      }
    })
    lib.bmap.add({
      mapType: 'BLiner',
      tag: lib.enums.TagEnum.AssetTypePoint,
      options: {
        enablePicked: false,
        autoSelect: false,
        style: {
          borderColor: 'rgba(27, 142, 236, .6)',
          borderWeight: 2,
          strokeWeight: 10,
          strokeColor: '#4BE6FF'
        }
      },
      layerData: {
        type: 'FeatureCollection',
        features: lineData
      }
    })
  }
  const worker = ref(null)

  const getList = () => {
    if (!listValue.value.length) return
    const params = {
      params: {
        assetTypeIdList: listValue.value[activeIndex.value].codes,
        professionType: lib.store().storeScreenOverView.scopeOfInspection.code,
        projectId: lib.store().screen.projectId
      }
    }
    removeDialog('AssetDetail') // 关闭资产详情弹框
    lib.bmap.removeByTag(lib.enums.TagEnum.AssetTypePoint) // 清除资产撒点
    lib.api.assetTypeApi.list(params).then((res) => {
      if (res.success) {
        // if (listValue.value[activeIndex.value].name == '标志标牌') {
        //   // setLine(res.result.list)
        //   const a = res.result.list.filter(item => item.coordinate && JSON.parse(item.coordinate).length)
        //   console.log(a, '8888888876')
        // } else {
        let icon
        if (res.result.list.length) {
          const { assetTypeId } = res.result.list[0]
          listValue.value.forEach((item) => {
            if (item.codes.includes(assetTypeId)) {
              icon = item.popIcon
            }
          })
        }
        setPoint(res.result.list, icon)
      }
    })
  }
  // item 选中
  const handleClickLi = (item, index) => {
    activeIndex.value = index
    getList()
  }
  // 左上角点击
  watch(
    () => lib.store().storeScreenOverView.scopeOfInspection,
    (value) => {
      if (value) {
        listValue.value = paramsList.value[value.code]
        getList()
      }
    },
    {
      immediate: true
    }
  )
  watch(
    () => lib.store().screen.projectId,
    (value) => {
      getList()
    }
  )
  onUnmounted(() => {
    lib.bmap.removeByTag(lib.enums.TagEnum.AssetTypePoint)
    removeDialog('AssetDetail') // 关闭资产详情弹框
  })
</script>

<style scoped lang="scss">
  .asset-type-over-view-page {
    position: absolute;
    bottom: -1726px;
    left: 100px;
    min-width: 303px;

    // height: 729px;
    height: auto;
    padding: 0 0 24px;
    background: url('@/assets/ScreenMiddlePage/assetType.png') no-repeat center;
    background-size: 100% 100%;
    .top-header {
      height: 99px;
      padding: 0 30px;
      font-family: 'Source Han Sans SC';
      font-size: 32px;
      font-style: normal;
      font-weight: 400;
      line-height: 99px;
      color: #ffffff;
      text-align: left;
      text-transform: none;
      border-bottom: 1px solid #2ddbff;
      > span {
        display: inline-block;
        vertical-align: middle;
      }
      .bg-icon {
        width: 30px;
        height: 10px;
        margin-left: 10px;
        background: #00db00;
      }
      .header-text {
        padding-left: 69px;
      }
    }
    ul {
      li {
        height: 99px;
        padding: 0 30px;
        font-family: 'Source Han Sans SC';
        font-size: 32px;
        font-style: normal;
        font-weight: 400;
        line-height: 99px;
        color: #ffffff;
        text-align: left;
        text-transform: none;
        cursor: pointer;
        &.active {
          background: linear-gradient(90deg, rgb(7 150 245 / 0%) 0%, rgb(75 224 255 / 32%) 50%, rgb(7 150 245 / 0%) 100%);
          border-radius: 0;
        }
        img,
        .name {
          display: inline-block;
          vertical-align: middle;
        }
        .name {
          padding-left: 49px;
        }
      }
    }
  }
</style>
