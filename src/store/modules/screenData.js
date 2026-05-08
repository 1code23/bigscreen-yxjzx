import moment from 'moment'

import { bigscreenApi } from '@/api/index.js'
import { defineStore } from 'pinia'

const useScreenPageStore = defineStore('screenData', {
  state: () => ({
    filterTree: [], // 底部
    mileageList: [], // 缩略图中里程号列表   [ { name: 'NK0+200',modelCode:'',prefix:'NK', evaluate: '优级', list: [{ name: '服务器' }] }]
    /*
    示例
    [{"name":"北线","mileage":[{"name":"NK0+000","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK0+100","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK0+200","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK0+300","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK0+400","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK0+500","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK0+600","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK0+700","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK0+800","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK0+900","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK1+000","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK1+100","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK1+200","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK1+300","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK1+400","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"NK1+500","evaluate":"中","modelCode":"","value":0,"list":[]}]},{"name":"南线","mileage":[{"name":"SK0+000","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK0+100","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK0+200","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK0+300","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK0+400","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK0+500","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK0+600","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK0+700","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK0+800","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK0+900","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK1+000","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK1+100","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK1+200","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK1+300","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK1+400","evaluate":"中","modelCode":"","value":0,"list":[]},{"name":"SK1+500","evaluate":"中","modelCode":"","value":0,"list":[]}]},{"name":"银城中路出口","mileage":[{"name":"YCZNK0+000","evaluate":"中","modelCode":"","value":0,"list":[]}]},{"name":"荣成路进口","mileage":[{"name":"RCZNK0+000","evaluate":"中","modelCode":"","value":0,"list":[]}]}]
    */
    transformData: {
      jobControl: {
        date: moment().format('YYYY-MM-DD'),
        currentStatus: ''
      },
      diseaseTracking: {
        date: moment().format('YYYY-MM-DD'),
        currentStatus: '发现'
      }
    } // 页面之间传值
  }),
  getters: {},
  actions: {
    async getModeCodeMileageRelation() {
      this.mileageList = []
      const res = await bigscreenApi.getMileageList({})
      if (res.success) {
        res.result.forEach((item) => {
          const mileageItem = {
            name: item.name,
            mileage: item.mileage.map((_) => {
              return {
                name: _,
                evaluate: '',
                modelCode: '',
                modelCodeList: [],
                value: 0,
                list: []
              }
            })
          }
          this.mileageList.push(mileageItem)
        })
      }

      const resModelCode = await bigscreenApi.getModeCodeMileageRelation({ structure_type: 4 })
      if (resModelCode.success) {
        const codeMileageList = resModelCode.result
        this.mileageList.forEach((_line) => {
          _line.mileage.forEach((_) => {
            const code = codeMileageList.filter((_code) => _code.mileage === _.name)
            if (code.length > 0) {
              _.modelCode = code[0].modelCode
              _.modelCodeList = code.map((_) => _.modelCode)
              _.value = code[0].mileageValue
            }
          })
        })
      }
    },
    getDeviceTreeType() {
      bigscreenApi.getDeviceTreeType({}).then((res) => {
        if (res.success) {
          this.filterTree = res.result
        }
      })
    }
  }
})

export default useScreenPageStore
