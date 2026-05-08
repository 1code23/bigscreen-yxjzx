import { watch } from 'vue'

import useStore from '@/store'
// import { gcj02tobd09 } from '@Common/utils/cesiumUtils/cesiumMethod.js'
import { gcj02tobd09 } from '@/utils/cesiumUtils/cesiumMethod.js'
import lib from '@/utils/lib.ts'
import List from '@/utils/花木片区道路技术状况数据.json'
import ListSix from '@/utils/花木道路评价示例数据.json'
import { createPopWindow, removeDialog } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'
export const useEvaluatePage = () => {
  const { screen } = useStore()
  let layerOptions = null
  const setLine = () => {
    removeDialog('EvaluateDetail')
    lib.bmap.removeByTag('EvaluateLine')
    setTimeout(() => {
      const evaluateLineData = {
        type: 'FeatureCollection',
        features: []
      }
      roadSectionSituation(
        'pci',
        (resList) => {
          console.log('pci', resList)
          resList.forEach((item) => {
            if (item.coordinate) {
              let level = item.pciLevel
              if (item.roadLevelName?.includes('公路')) {
                if (item.pci < 60) {
                  level = '差'
                } else if (item.pci < 70) {
                  level = '次'
                } else if (item.pci < 80) {
                  level = '中'
                } else if (item.pci < 90) {
                  level = '良'
                } else if (item.pci < 100) {
                  level = '优'
                }
              }
              evaluateLineData.features.push({
                type: 'Feature',
                properties: {
                  // name: item.pciRating
                  name: level,
                  picked: false,
                  id: item.id,
                  coordinates: JSON.parse(item.coordinateBaidu)[0]
                },
                item,
                geometry: {
                  type: 'LineString',
                  coordinates: JSON.parse(item.coordinateBaidu)[0]
                }
              })
            }
          })

          const lineOptions = {
            enablePicked: true,
            autoSelect: true,
            style: {
              strokeWeight: 10,
              // strokeColor: [
              //   'case',
              //   ['boolean', ['feature-state', 'picked'], false],
              //   '#04D87C',
              //   ['match', ['get', 'name'], 'A', '#04D87C', 'B', '#038DF6', 'C', '#8D90FF', 'D', '#E8F0C0', 'E', 'red', '#04D87C']
              // ]
              strokeColor: [
                'case',
                ['boolean', ['get', 'picked'], false],
                '#1414d0',
                [
                  'match',
                  ['get', 'name'],
                  '优',
                  '#04D87C',
                  '良',
                  '#038DF6',
                  '中',
                  '#8D90FF',
                  '次',
                  '#E8F0C0',
                  '差',
                  'red',
                  '合格',
                  '#8D90FF',
                  '不合格',
                  '#E8F0C0',
                  '#04D87C'
                ]
              ]
            },
            zIndex: 1000
          }
          const layer = lib.bmap.getLayerByTag('EvaluateLine')
          if (layer) {
            layer.setData(evaluateLineData)
            return
          }

          lib.bmap.add({
            mapType: 'BLiner',
            tag: 'EvaluateLine',
            options: lineOptions,
            layerData: evaluateLineData,
            onClick: async (e) => {
              removeDialog('EvaluateDetail')
              createPopWindow(
                'EvaluateDetail',
                {
                  left: e.pixel.x - 832 + 'px',
                  top: e.pixel.y - 152 + 'px',
                  tag: 'EvaluateDetail',
                  closeFunc: () => {
                    lib.bmap.showLayerByTag(lib.enums.TagEnum.ProjectLine)
                  }
                },
                e.value.dataItem.item
              )
            }
          })
        },
        101
      )
      // listMap.forEach((item) => {
      //   if (item.coordinate) {
      //     evaluateLineData.features.push({
      //       type: 'Feature',
      //       properties: {
      //         name: item.pciRating
      //       },
      //       item,
      //       geometry: {
      //         type: 'LineString',
      //         coordinates: JSON.parse(item.coordinate)[0]
      //       }
      //     })
      //   }
      // })
      // const lineOptions = {
      //   enablePicked: true,
      //   autoSelect: true,
      //   style: {
      //     strokeWeight: 10,
      //     strokeColor: [
      //       'case',
      //       ['boolean', ['feature-state', 'picked'], false],
      //       '#04D87C',
      //       ['match', ['get', 'name'], 'A', '#04D87C', 'B', '#038DF6', 'C', '#8D90FF', 'D', '#E8F0C0', '#04D87C']
      //     ]
      //   }
      // }
      // lib.bmap.add({
      //   mapType: 'BLiner',
      //   tag: 'EvaluateLine',
      //   options: lineOptions,
      //   layerData: evaluateLineData,
      //   onClick: (e) => {
      //     removeDialog('EvaluateDetail')
      //     createPopWindow(
      //       'EvaluateDetail',
      //       {
      //         left: e.pixel.x - 832 + 'px',
      //         top: e.pixel.y - 152 + 'px',
      //         tag: 'EvaluateDetail',
      //         closeFunc: () => {
      //           lib.bmap.showLayerByTag(lib.enums.TagEnum.ProjectLine)
      //         }
      //       },
      //       e.value.dataItem.item
      //     )
      //   }
      // })
    }, 200)
  }

  watch(
    () => screen.activePage,
    (value) => {
      if (value == 'EvaluatePage') {
        // 评价情况下执行
        setLine()
      } else {
        removeDialog('EvaluateDetail')
        lib.bmap.removeByTag('EvaluateLine')
        // layerOptions && lib.MyMap.removeMapvLayer(layerOptions)
      }
    }
  )
  return {
    setLineEvaluate: setLine
  }
}
export const roadSectionSituation = async (fieldName, call, value) => {
  await nextTick()
  const yearMonthValue = lib.store().screen.yearMonthValue
  if (!yearMonthValue) {
    call([])
    return
  }
  const params = {
    // projectId: 58,
    projectId: lib.store().screen.projectId,
    // 'startDate': `2024-01-01 00:00:00`,
    // 'endDate': `2025-01-01 23:59:59`,
    startDate: `${yearMonthValue}-01 00:00:00`,
    endDate: `${yearMonthValue}-${new Date(yearMonthValue.split('-')[0], yearMonthValue.split('-')[1], 0).getDate()} 23:59:59`,
    roadType: lib.store().screen.selectedRoadType,
    // lib.store().screen.yearMonthValue
    // 'fieldName': 'pci',
    fieldName: fieldName,
    fieldValue: value || 70
  }
  // iri
  lib.api.bigScreenEvaluateApi.roadSectionSituation(params).then((res) => {
    if (res.success) {
      const list = JSON.parse(JSON.stringify(res.result))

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
      call(list)
    }
  })
}
