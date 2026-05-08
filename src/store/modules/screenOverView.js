import { defineStore } from 'pinia'
const useScreenOverView = defineStore('screenOverView', {
  state: () => ({
    diseaseIsVisible: true, // 今日病害撒点不隐藏默认
    equipmentisVisible: true, // 今日设备撒点不隐藏默认

    allPagePointVisible: true, // 当前页面所有点位是否显示

    scopeOfInspection: null // 检测范围选中项
  }),
  actions: {}
})
export default useScreenOverView
