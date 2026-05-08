import moment from 'moment'

import { defineStore } from 'pinia'
const useScreenDiseasePageStore = defineStore('screenDiseasePage', {
  state: () => ({
    level: null, // 图例病害撒点选中等级
    typeCode: 'today', // 病害总览的code
    formDataTop: {
      assetStandardConfigId: null, // 资产标准类型
      assetTypeId: null, // 资产类型
      diseaseTypeId: null, // 病害类型
      diseaseTypeids: [], // 病害类型ids
      yearMonthValue: [moment().format('YYYY-01'), moment().format('YYYY-MM')]
    }, // 中间顶部参数
    statusList: ['ywx', 'wwx', '-1'], // 中间撒点状态参数
    diseaseParams: {
      // 中间病害撒点参数
      statusList: ['ywx', 'wwx', '-1'], // 中间撒点状态参数
      screeRepairStatus: null, // 病害修复统计点击code
      structureId: null // 病害空间分布选中的路格或者道路id
    }
  }),
  actions: {}
})
export default useScreenDiseasePageStore
