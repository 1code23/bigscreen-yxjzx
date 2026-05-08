<!--
 * @Description: 大屏主页面
 * @Autor: qian
 * @Date: 2023-06-19 17:04:41
 * @LastEditors: tianmengxue 3117180756@qq.com
 * @LastEditTime: 2025-12-22 15:31:00
-->
<template>
  <div class="Screen" id="Screen">
    <div id="map-container"></div>
    <ScreenTop></ScreenTop>
    <div class="screen-movable-area">
      <ScreenLeft class="left-pannel" />
      <div class="screen-movable-area-main" id="popUpRoot">
        <ScreenMiddlePage></ScreenMiddlePage>
      </div>
      <ScreenRight class="right-pannel" />
    </div>
    <!-- <ScreenBottom></ScreenBottom> -->
    <!-- 大图预览 -->
    <el-image-viewer
      v-if="storeDictionary.showBigImgList.length > 0"
      @close="closeViewer"
      :url-list="storeDictionary.showBigImgList"
      :initial-index="storeDictionary.showBigImgInitialIndex" />
  </div>
</template>

<script setup>
  import { onBeforeUnmount, onMounted } from 'vue'

  // import ScreenBottom from '../Screen/ScreenBottom/index.vue'
  import ScreenLeft from './ScreenLeft/index.vue'
  import ScreenMiddlePage from './ScreenMiddlePage/index.vue'
  import ScreenRight from './ScreenRight/index.vue'
  import ScreenTop from './ScreenTop/index.vue'

  import useStore from '@/store'
  // import { gcj02tobd09, wgs84tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
  import { gcj02tobd09, wgs84tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
  import lib from '@/utils/lib.ts'
  import MyMap from '@/utils/map.js'
  import custom_map_config from '@/utils/mapData/custom_map_config .json'
  import { mapStyleNew } from '@/utils/mapStyle.js'
  import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
  const { storeDictionary } = useStore()
  const clusterLayer = ref(null)
  // 关闭 清空 大图预览
  const closeViewer = () => {
    storeDictionary.DIALOG_IMG([])
  }

  const getStructureList = () => {
    const layerOptions = []
    lib.api.structureApi.list({ params: { projectId: lib.store().screen.projectId, leaf: true } }).then((response) => {
      if (response.success && response.result.list) {
        const list = response.result.list
        list.forEach((_) => {
          if (_.coordinate) {
            let arr = JSON.parse(_.coordinate)[0]
            let arrBaidu = []
            arr.map((item) => {
              arrBaidu.push(gcj02tobd09(item[0], item[1]))
            })
            _.coordinateBaidu = JSON.stringify([arrBaidu])
          }
        })
        const lineData = []
        list.forEach((_) => {
          if (_.coordinate) {
            const lineItem = {
              type: 'Feature',
              geometry: {
                type: 'LineString',
                coordinates: JSON.parse(_.coordinateBaidu)[0]
              }
              // color: 'blue'
            }
            lineData.push(lineItem)
          }
        })
        lib.bmap.add({
          mapType: 'BLiner',
          tag: lib.enums.TagEnum.ProjectLine,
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
        // response.result.list.forEach((data) => {
        //   if (data.coordinate) {
        //     layerOptions.push({
        //       geometry: {
        //         type: 'LineString',
        //         coordinates: JSON.parse(data.coordinate)[0]
        //       },
        //       color: '#3EFA96'
        //     })
        //   }
        // })
        // const layerProjects = new mapvgl.LineLayer({
        //   width: 5,
        //   antialias: true,
        //   lineJoin: 'bevel'
        // })
        // layerProjects.setData(layerOptions)
        // lib.MyMap.addMapvLayer(layerProjects)
      }
    })
  }

  const getDiseaseList = () => {
    const iconOptions = []
    lib.api.diseaseApi.list({ params: { projectId: lib.store().screen.projectId, leaf: true } }).then((response) => {
      if (response.success && response.result.list.length) {
        response.result.list.forEach((data) => {
          if (data.coordinate) {
            iconOptions.push({
              geometry: {
                type: 'Point',
                coordinates: JSON.parse(data.coordinate)
              },
              data: data,
              properties: {
                icon: getUrl(data.level)
              }
            })
          }
        })
        // const iconLayer = new mapvgl.IconLayer({
        //   width: 73,
        //   height: 109,
        //   offset: [0, 0],
        //   opacity: 1,
        //   icon: (e) => {
        //     console.log('url', e)
        //     return getUrl(e)
        //   },
        //   enablePicked: true, // 是否可以拾取
        //   renderOrder: 3,
        //   onClick: (e) => {
        //     // 点击事件
        //     console.log('click', e)
        //     if (e.dataIndex >= 0) {
        //       removeDialog()
        //       createPopWindow('DiseaseDetails', {
        //         left: '50px',
        //         top: '200px'
        //       })
        //     }
        //   }
        // })
        // iconLayer.setData(iconOptions)
        // lib.MyMap.addMapvLayer(iconLayer)

        // 聚合
        clusterLayer.value = new mapvgl.ClusterLayer({
          minSize: 200,
          maxSize: 300,
          clusterRadius: 150,
          showText: true,
          maxZoom: 19,
          minZoom: 4,
          gradient: {
            0: 'rgba(23, 166, 231,0.9)'
          },
          textOptions: {
            fontSize: 26,
            color: 'white',
            format: function (count) {
              return count
            }
          },
          enablePicked: true,
          onClick(e) {
            if (e.dataItem) {
              // 可通过dataItem下面的children属性拿到被聚合的所有点
              console.log(e.dataItem)
              removeDialog()
              createPopWindow('DiseaseDetails', {
                left: '50px',
                top: '200px'
              })
            }
          }
        })
        lib.MyMap.addMapvLayer(clusterLayer.value)
        clusterLayer.value.setData(iconOptions)
      }
    })
  }

  const getUrl = (level) => {
    return new URL(`../../assets/mapImg/MapPoint/DiseaseIcon${level}.png`, import.meta.url).href
  }

  onMounted(() => {
    lib.MyMap = new MyMap('map-container')
    // lib.MyMap.map.setMapStyleV2({ styleJson: custom_map_config }) // 地图样式
    lib.MyMap.map.setMapStyleV2({ styleJson: mapStyleNew }) // 地图样式
    getStructureList()
    getDiseaseList()
  })
  onBeforeUnmount(() => {
    lib.MyMap.map.destroy()
  })
</script>
<style lang="scss" scoped>
  .Screen {
    $m-t: 152px; // 距离上方高度

    position: relative;
    width: $screen-width;
    height: $screen-height;
    overflow: hidden;
    #map-container {
      position: absolute;
      inset: 0;
      z-index: 1;
      width: 100%;
    }

    // background: #000000;
    .screen-movable-area {
      position: absolute;
      top: $m-t;
      right: 0;
      left: 0;
      z-index: 999;
      display: flex;
      pointer-events: none;
      .screen-movable-area-main {
        position: relative;
        flex: 1;
        height: 0;
        pointer-events: auto;
      }
      .left-pannel {
        transition: all 0.5s;
        &.show {
          margin-left: 0;
        }
      }
      .right-pannel {
        transition: all 0.5s;
        &.show {
          margin-right: 0;
        }
      }
    }
  }
</style>
