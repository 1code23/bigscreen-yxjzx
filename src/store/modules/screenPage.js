/*
 * @Description: 百度地图相关方法
 * @Autor: qian
 * @Date: 2023-06-19 17:53:37
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-04-17 11:34:23
 */
import { defineStore } from 'pinia'

const useScreenPageStore = defineStore('screenPage', {
  state: () => ({
    isSetCarTrack: false, // 是否显示车辆详情 车辆轨迹
    activePage: 'OverviewPage', // OverviewPage 概览 DiseasePage 病害 EvaluatePage 评价
    projectId: null, // 项目id
    projectName: null, // 项目名字
    projectInfo: null, // 项目信息
    isShowDetailPage: false, // 工单详情页面是否展示
    yearMonthValue: '', // 中间选择的月份
    mapType: 'BMAP_NORMAL_MAP', // 默认地图类型 BMAP_NORMAL_MAP:百度地图 BMAP_SATELLITE_MAP:百度卫星地图
    isCimMap: false,
    tilt: true, // 倾斜
    pavementConditionPredictionChartBg: '', // 路面技术状况预测与养护建议的图表背景
    pauseEquipment: null, // 设备撒点定时器
    resumeEquipment: null, // 设备撒点定时器
    selectedRoadType: 'city_road', // 评价页面选择的道路类型
    // #region 进度条关联内容
    process: {
      isRecall: false, // 是否是回溯状态
      professionType: 'sz', // 巡查作业选择类型
      dateTime: null, // 时间轴选择日期 YYYY-MM-DD
      nowDateTime: null, // 时间进度条跑到的时间
      status: null // 是否正在播放
    },
    // #region 进度条关联内容
    diseaseRoadId: null, // 病害路格id
    diseaseRoadTreeLevel: null // 病害路格层级
  }),
  getters: {},
  actions: {
    // 当前激活的菜单
    setActivePage(activePage) {
      this.activePage = activePage
    },
    // 设置id
    setProjectId(projectId) {
      this.projectId = projectId
    },
    // 设置名字
    setProjectName(projectName) {
      this.projectName = projectName
    },
    // 设置id和名字
    setProject(projectId, projectName) {
      this.setProjectId(projectId)
      this.setProjectName(projectName)
    },
    // 设置项目信息
    setProjectInfo(projectInfo) {
      this.projectInfo = projectInfo
    }
  },
  persist: {
    enabled: true,
    strategies: [
      {
        key: 'YXJ_screenPage', // 设置存储的key
        storage: sessionStorage,
        paths: ['projectId', 'projectName', 'projectInfo'] // 指定要长久化的字段
      }
    ]
  }
})

export default useScreenPageStore
