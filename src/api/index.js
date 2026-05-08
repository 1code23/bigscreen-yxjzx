import request from '@/utils/request'

export const commonApi = {
  getDictMap: (params) => request({ url: 'rest/dic/getDicMap', method: 'post', data: params }), // 获取所有字典map对象
  getPicture: (params) => request({ url: 'rest/doc/attachList', method: 'post', data: params }), // 获取文件
  getServerUrl: (params) => request({ url: 'rest/doc/serverUrl', method: 'post', data: params }), // 获取前缀
  getUserInfo: (params) => request({ url: 'rest/auth/getUserInfo', method: 'post', data: params }), // 获取用户信息
  attachList: (params) => request({ url: 'rest/docDiy/attachList', method: 'post', data: params })
}

const getDLLData = (url, params) => {
  return request({
    // url: 'rest/ConfigData/direct/DLL1/' + url, // 测服
    url: 'rest/ConfigData/direct/DLL/' + url, // 正服
    method: 'post',
    data: params
  })
}
export const trafficDataApi = {
  getDayData: (params) =>
    request({
      url: 'rest/trafficData/getDayData',
      method: 'post',
      data: params
    }),

  getLeidaData: (params) =>
    request({
      url: 'rest/trafficData/getLeidaData',
      method: 'post',
      data: params
    }),
  getLeidaHourData: (params) =>
    request({
      url: '/rest/trafficData/getLeidaHourData',
      method: 'post',
      data: params
    }),
  getPassRate: (params) =>
    request({
      url: '/rest/trafficData/getPassRate',
      method: 'post',
      data: params
    }),
  getPassRateWithSaturation: (params) =>
    request({
      url: '/rest/trafficData/getPassRateWithSaturation',
      method: 'post',
      data: params
    })
}

export const bigscreenApi = {
  getProjectDeviceGroupList: (params) =>
    request({
      url: 'rest/bigscreen/getProjectDeviceGroupList',
      method: 'post',
      data: params
    }),
  deviceGroupData: (params) =>
    request({
      url: 'rest/bigscreen/deviceGroupData',
      method: 'post',
      data: params
    }),
  getIotDataList: (params) =>
    request({
      url: 'rest/bigscreen/getIotDataList',
      method: 'post',
      data: params
    }),
  emergencyFrequencyLevel: (params) =>
    request({
      url: 'rest/bigscreen/emergencyFrequencyLevel',
      method: 'post',
      data: params
    }),
  emergencyAnalysis: (params) =>
    request({
      url: 'rest/bigscreen/emergencyAnalysis',
      method: 'post',
      data: params
    }),
  structutrScienceDecision: (params) =>
    request({
      url: 'rest/bigscreen/structutrScienceDecision',
      method: 'post',
      data: params
    }),
  getModeCodeMileageRelation: (params) =>
    request({
      url: 'rest/bigscreen/getModeCodeMileageRelation ',
      method: 'post',
      data: params
    }),
  getMileageList: (params) =>
    request({
      url: 'rest/bigscreen/getMileageList',
      method: 'post',
      data: params
    }),
  getDeviceTreeType: (params) =>
    request({
      url: 'rest/bigscreen/getDeviceTreeType',
      method: 'post',
      data: params
    }),
  getDeviceModelWithMileage: (params) =>
    request({
      url: 'rest/bigscreen/getDeviceModelWithMileage',
      method: 'post',
      data: params
    }),
  getDeviceLeafMileage: (params) =>
    request({
      url: 'rest/bigscreen/getDeviceLeafMileage',
      method: 'post',
      data: params
    }),
  structureMonitor: (params) =>
    request({
      url: 'rest/bigscreen/structureMonitor',
      method: 'post',
      data: params
    }),
  structureMonitorStatistics: (params) =>
    request({
      url: 'rest/bigscreen/structureMonitorStatistics',
      method: 'post',
      data: params
    }),
  structureMonitorDevice: (params) =>
    request({
      url: 'rest/bigscreen/structureMonitorDevice',
      method: 'post',
      data: params
    }),
  emergencyStatistics: (params) =>
    request({
      url: 'rest/bigscreen/emergencyStatistics',
      method: 'post',
      data: params
    }),
  emergencyEvaluation: (params) =>
    request({
      url: 'rest/bigscreen/emergencyEvaluation',
      method: 'post',
      data: params
    }),
  getDeviceEmergencyStatistics: (params) =>
    request({
      url: 'rest/bigscreen/getDeviceEmergencyStatistics',
      method: 'post',
      data: params
    }),
  getEvaluatePythonPushType: (params) =>
    request({
      url: 'rest/bigscreen/getEvaluatePythonPushType',
      method: 'post',
      data: params
    }),
  smartMaintenance: (params) =>
    request({
      url: 'rest/bigscreen/smartMaintenance',
      method: 'post',
      data: params
    })
}
export const configviewpointApi = {
  getViewPoint: (params) =>
    request({
      url: 'rest/configViewpoint/getViewPoint',
      method: 'post',
      data: params
    })
}
export const evaluatePythonPushApi = {
  list: (params) => {
    return getDLLData('rest/evaluatePythonPush/list', params)
  }
}

export const roadRatingApi = {
  getRating: (params) =>
    request({
      url: 'rest/roadRating/getRating',
      method: 'post',
      data: params
    }),
  roadQuality: (params) =>
    request({
      url: 'rest/roadRating/roadQuality',
      method: 'post',
      data: params
    })
}

export const bigScreePdRoadControllerApi = {
  emergencyStatistics: (params) => {
    return getDLLData('rest/bigScreePdRoadController/emergencyStatistics', params)
  },
  smartMaintenance: (params) => {
    return getDLLData('rest/bigScreePdRoadController/smartMaintenance', params)
  },
  lifeEvaluateCycle: (params) => {
    return getDLLData('rest/bigScreePdRoadController/lifeEvaluateCycle', params)
  },
  deviceResumeCard: (params) => {
    return getDLLData('rest/bigScreePdRoadController/deviceResumeCard', params)
  },
  emergencyAssess: (params) => {
    return getDLLData('rest/bigScreePdRoadController/emergencyAssess', params)
  },
  getEmergency: (params) => {
    return getDLLData('rest/bigScreePdRoadController/getEmergency', params)
  }
}

export const pdInspectionMaintenanceApi = {
  getMaintenanceOrders: (params) => {
    return getDLLData('rest/pdInspectionMaintenance/getMaintenanceOrders', params)
  },
  getMaintenanceOrderDetails: (params) => {
    return getDLLData('rest/pdInspectionMaintenance/getMaintenanceOrderDetails', params)
  },
  jobControl: (params) => {
    return getDLLData('rest/pdInspectionMaintenance/jobControl', params)
  },
  getDefectOrders: (params) => {
    return getDLLData('rest/pdInspectionMaintenance/getDefectOrders', params)
  },
  geDefectOrderDetails: (params) => {
    return getDLLData('rest/pdInspectionMaintenance/geDefectOrderDetails', params)
  }
}

export const pdRoadDeviceAlertApi = {
  deviceAlertStatistics: (params) => {
    return getDLLData('rest/pdRoadDeviceAlert/deviceAlertStatistics', params)
  },
  getDeviceModel: (params) => {
    return getDLLData('rest/pdRoadDeviceAlert/getDeviceModel', params)
  }
}

export const pdRoadEmergencyManageApi = {
  tractionEvaluation: (params) => {
    return getDLLData('rest/pdRoadEmergencyManage/tractionEvaluation', params)
  }
}

export const deviceManageApi = {
  monitorList: (params) => {
    return getDLLData('rest/deviceManage/monitorList', params)
  }
}

export const structureApi = {
  list: (params) =>
    request({
      url: 'rest/structure/list',
      method: 'post',
      data: params
    }),
  getProjectStructures: (params) =>
    request({
      url: 'rest/projectManage/getProjectStructures',
      method: 'post',
      data: params
    }),
    getCarLocateHisByCarPlateList: (params) =>
      request({
        url: 'rest/miniProgramReport/getCarLocateHisByCarPlateList',
        method: 'post',
        data: params
      })
}

export const diseaseApi = {
  // 病害数量
  statisticLeveCount: (params) =>
    request({
      url: 'rest/bigScreenDisease/statisticLeveCount',
      method: 'post',
      data: params
    }),
  // 病害聚合数量
  diseaseAggregation: (params) =>
    request({
      url: 'rest/bigScreenDisease/diseaseAggregation',
      method: 'post',
      data: params
    }),
  // 高风险病害列表
  diseaseCountStatistic: (params) =>
    request({
      url: 'rest/bigScreenDisease/diseaseCountStatistic',
      method: 'post',
      data: params
    }),
  // 高风险病害统计
  diseaseCount: (params) =>
    request({
      url: 'rest/bigScreenDisease/diseaseCount',
      method: 'post',
      data: params
    }),
  list: (params) =>
    request({
      url: 'rest/disease/list',
      method: 'post',
      data: params
    }),
  bigScreeDiseaseList: (params, signal) =>
    request({
      url: 'rest/bigScreenDisease/bigScreeDiseaseList',
      method: 'post',
      data: params,
      signal
    }),
  // 高风险病害头部饼图
  diseaseStatistics: (params) =>
    request({
      url: 'rest/disease/diseaseStatistics',
      method: 'post',
      data: params
    }),
  get: (params) =>
    request({
      // 获取单条病害
      url: 'rest/disease/get',
      method: 'post',
      data: params
    }),
  getDiseaseData: (params) =>
    request({
      // 获取单条病害
      url: 'rest/disease/getDiseaseData',
      method: 'post',
      data: params
    }),
  getOriDiseaseDetail: (params) =>
    request({
      // 病害线索的详情接口
      url: 'rest/oriDisease/get',
      method: 'post',
      data: params
  }),  
  getJueRoadDetail: (params) =>
    request({
      // 掘路施工的详情接口
      url: 'rest/event/get',
      method: 'post',
      data: params
  }), 
  getOriDiseaseData: (params) =>
    request({
      // 获取单条病害
      url: 'rest/bigScreenDisease/getOriDiseaseData ',
      method: 'post',
      data: params
    })
  // /rest/bigScreenDisease/getOriDiseaseData
}

export const overviewApi = {
  // 资产总览
  assetStatistics: (params) =>
    request({
      url: 'rest/overview/assetStatistics',
      method: 'post',
      data: params
    }),
  // 重点路段统计
  focusStructureStatistics: (params) =>
    request({
      url: 'rest/overview/focusStructureStatistics',
      method: 'post',
      data: params
    }),
  diseaseProcessStatistics: (params) =>
    request({
      url: 'rest/overview/diseaseProcessStatistics',
      method: 'post',
      data: params
    }),
  inspectionIntelligence: (params) =>
    request({
      url: 'rest/overview/inspectionIntelligence',
      method: 'post',
      data: params
    }),
  roadEvaluate: (params) =>
    request({
      url: 'rest/overview/roadEvaluate',
      method: 'post',
      data: params
    })
}
/** 项目管理 */
export const projectManageApi = {
  list: (params) =>
    request({
      url: 'rest/sysUserDiy/projectsByCurrentUserId',
      method: 'post',
      data: params
    }),
  get: (params) =>
    request({
      url: 'rest/projectManage/get',
      method: 'post',
      data: params
    })
}
export const inspectionPlanApi = {
  // 工单详情弹框
  getScreenDetail: (params) =>
    request({
      url: 'rest/inspectionPlan/getScreenDetail',
      method: 'post',
      data: params
    }),
  // 病害类型树查询
  diseaseTypeList: (params) =>
    request({
      url: 'rest/diseaseType/list',
      method: 'post',
      data: params
    })
}

/** 概览页 */
export const overViewPageApi = {
  // 巡检范围
  inspectionScope: (params) =>
    request({
      url: 'rest/overview/inspectionScope',
      method: 'post',
      data: params
    }),
  // 统计该项目的设备人员卡片
  statisticsCard: (params) =>
    request({
      url: 'rest/overview/statisticsCard',
      method: 'post',
      data: params
    }),
  // 资产列表最后一个节点id 是路格
  structureResourceList: (params) =>
    request({
      url: 'rest/structureResource/list',
      method: 'post',
      data: params
    }),
  // 根据项目或者车牌获取车辆的最新位置
  // getLatestGpsList: (params) =>
  //   request({
  //     url: 'rest/car/getLatestGpsList',
  //     method: 'post',
  //     data: params
  //   }),
  // 车辆历史轨迹获取-根据时间获取
  // getHistoryGpsList: (params) =>
  //   request({
  //     url: 'rest/car/getHistoryGpsList',
  //     method: 'post',
  //     data: params
  //   }),

  // 获取工单详情
  inspectionPlanByDeviceCode: (params) =>
    request({
      url: 'rest/overview/inspectionPlanByDeviceCode',
      method: 'post',
      data: params
    }),
  bigScreenPlanById: (params) =>
    request({
      url: 'rest/overview/bigScreenPlanById',
      method: 'post',
      data: params
    }),

  // 获取车辆轨迹
  getHistoryGpsLis: (params) =>
    request({
      url: 'rest/car/getHistoryGpsLis',
      method: 'post',
      data: params
    }),
  // 当天该项目下原始病害撒点
  diseaseList: (params, signal) =>
    request({
      // url: 'rest/oriDisease/list',
      url: 'rest/overview/bigScreenOriDiseaseList',
      method: 'post',
      data: params,
      signal
    }),
  // 掘路工程撒点
  jueRoadList: (params, signal) =>
    request({
      url: 'rest/overview/bigScreenEvenExcavateList',
      method: 'post',
      data: params,
      signal
    }),
  // 返回关联最新一条的工单详情（包含巡检路线）
  getNewestPlan: (params) =>
    request({
      url: 'rest/inspectionPlan/getNewestPlan',
      method: 'post',
      data: params
    }),
  // 今日作业接口
  getInspectionPlanStatistics: (params) =>
    request({
      // url: 'rest/inspectionPlan/getInspectionPlanStatistics',
      url: 'rest/inspectOrder/getInspectionPlanStatistics',
      method: 'post',
      data: params
    }),
  // 病害全过程跟踪-病害全流程
  diseaseProcessStatistics: (params) =>
    request({
      url: 'rest/overview/diseaseProcessStatistics',
      method: 'post',
      data: params
    }),
  // 今日病害统计接口
  oriDiseaseTypeStatistics: (params) =>
    request({
      url: 'rest/oriDisease/oriDiseaseTypeStatistics',
      method: 'post',
      data: params
    }),
  // 获取某项目下人员实时位置
  // realTimeLocationByProject: (params) =>
  //   request({
  //     url: 'rest/peopleLocate/realTimeLocationByProject',
  //     method: 'post',
  //     data: params
  //   }),
  // 获取某人员定位卡当天的位置/轨迹
  // peopleTrajectoryByDeviceCode: (params) =>
  //   request({
  //     url: 'rest/peopleLocate/peopleTrajectoryByDeviceCode',
  //     method: 'post',
  //     data: params
  //   }),
  // 车辆和人员等设备的最新位置
  getLatestLocation: (params) =>
    request({
      url: 'rest/car/getLatestLocation',
      method: 'post',
      data: params
    }),
  // 大屏车辆人员初始加载最新数据
  initLatestData: (params) =>
    request({
      url: 'rest/overview/initLatestData',
      method: 'post',
      data: params
    }),
  // 车辆和人员等设备的历史轨迹
  getHistoryLocation: (params) =>
    request({
      url: 'rest/car/getHistoryLocation',
      method: 'post',
      data: params
    }),
  // 巡检作业
  inspectionWorkStatistic: (params) =>
    request({
      url: 'rest/overview/inspectionWorkStatistic',
      method: 'post',
      data: params
    }),
  // 累计巡检里程
  sumInspectionMileageProject: (params) =>
    request({
      url: 'rest/overview/sumInspectionMileageProject',
      method: 'post',
      data: params
    }),
  // 大屏时间轴回溯接口
  inspectionPlanTimeBack: (params) =>
    request({
      url: 'rest/overview/inspectionPlanTimeBack',
      method: 'post',
      data: params
    })
}
/** 天气情况 */
export const weatherApi = {
  getWeather: (params) =>
    request({
      url: 'rest/weather/getWeather',
      method: 'post',
      data: params
    })
}

/** 病害界面 */
export const bigScreenDiseaseApi = {
  // 病害修复统计
  repairStatistics: (params) =>
    request({
      url: 'rest/bigScreenDisease/repairStatistics',
      method: 'post',
      data: params
    }),
  // 大屏病害界面-病害发展趋势
  levelDistribution: (params) =>
    request({
      url: 'rest/bigScreenDisease/levelDistribution',
      method: 'post',
      data: params
    }),
  // 大屏病害界面-病害总览统计
  diseaseOverviewStatistics: (params) =>
    request({
      url: 'rest/bigScreenDisease/diseaseOverviewStatistics',
      method: 'post',
      data: params
    }),
  // 大屏病害界面-病害总览统计-最新版
  diseaseOverview: (params) =>
    request({
      url: 'rest/bigScreenDisease/diseaseOverview',
      method: 'post',
      data: params
    }),
  // 大屏病害界面-病害分类统计
  diseaseTypeAnalysis: (params) =>
    request({
      url: 'rest/bigScreenDisease/diseaseTypeAnalysis',
      method: 'post',
      data: params
    }),
  // 大屏病害界面-病害空间分布
  spaceDistribution: (params) =>
    request({
      url: 'rest/bigScreenDisease/spaceDistribution',
      method: 'post',
      data: params
    }),
  // 大屏病害界面-病害时间分布
  timeDistribution: (params) =>
    request({
      url: 'rest/bigScreenDisease/timeDistribution',
      method: 'post',
      data: params
    }),
  // 大屏病害界面-病害时间分布下探
  timeDistributionExploration: (params) =>
    request({
      url: 'rest/bigScreenDisease/timeDistributionExploration',
      method: 'post',
      data: params
    }),
  // 高风险病害数量统计
  diseaseCount: (params) =>
    request({
      url: 'rest/bigScreenDisease/timeDistributdiseaseCountionExploration',
      method: 'post',
      data: params
    })
}
export const diseaseWorkOrderApi = {
  // 病害工单详情
  get: (params) =>
    request({
      url: 'rest/diseaseWorkOrder/get',
      method: 'post',
      data: params
    })
}
/** 资产管理 */
export const assetcApi = {
  // 资产标准列表
  list: (params) =>
    request({
      url: 'rest/assetStandardConfig/list',
      method: 'post',
      data: params
    }),
  // 资产类型列表
  typeList: (params) =>
    request({
      url: 'rest/assetType/diyList',
      method: 'post',
      data: params
    })
}

export const assetTypeApi2 = {
  list: (params) =>
    request({
      url: 'rest/assetType/list',
      method: 'post',
      data: params
    })
}

// #region 大屏车巡实时视频
export const inspectionPlanDeviceApi = {
  // 获取当前项目下的车辆列表 右上角
  queryCarVideoList: (params) =>
    request({
      url: 'rest/overview/queryCarVideoList',
      method: 'post',
      data: params
    }),
  // 实时视频
  queryVideoUrlByDeviceId: (params) =>
    request({
      url: 'rest/inspectionPlanDevice/queryVideoUrlByDeviceId',
      method: 'post',
      data: params
    })
}
// #endregion 大屏车巡实时视频

// region 资产类型
export const assetTypeApi = {
  // 分页查询资产列表
  list: (params) =>
    request({
      url: 'rest/assetc/list',
      method: 'post',
      data: params
    }),
  // 资产详情
  get: (params) =>
    request({
      url: 'rest/assetc/get',
      method: 'post',
      data: params
    }),
  // 该路格下的资产统计信息
  statisticsStructureResourceAsset: (params) =>
    request({
      url: 'rest/overview/statisticsStructureResourceAsset',
      method: 'post',
      data: params
    })
}
// endregion 资产类型

// #region 评价页
export const bigScreenEvaluateApi = {
  // 大屏评价界面-项目总体技术状况评价
  overallSituation: (params) =>
    request({
      url: 'rest/bigScreenEvaluate/overallSituation',
      method: 'post',
      data: params
    }),
  // 大屏评价界面-路段技术状况评价-根据指标筛选
  roadSectionSituation: (params) =>
    request({
      url: 'rest/bigScreenEvaluate/roadSectionSituation',
      method: 'post',
      data: params
    }),
  // 大屏评价界面-计算最新PCI优良率平均值
  evaluateManageResultAvg: (params) =>
    request({
      url: 'rest/bigScreenEvaluate/evaluateManageResultAvg',
      method: 'post',
      data: params
    }),
  // 大屏评价界面-获取最新评价月份
  latestEvaluateManage: (params) =>
    request({
      url: 'rest/bigScreenEvaluate/latestEvaluateManage',
      method: 'post',
      data: params
    }),
  // 大屏评价界面-路面技术状况评价-取最新一次记录的平均值
  latestRoadAvgEvaluate: (params) =>
    request({
      url: 'rest/bigScreenEvaluate/latestRoadAvgEvaluate',
      method: 'post',
      data: params
    }),
  // 最近四个月的PCI结果条形图
  pciLatestAvgEvaluate: (params) =>
    request({
      url: 'rest/bigScreenEvaluate/pciLatestAvgEvaluate',
      method: 'post',
      data: params
    })
}
// #endregion 评价页

export const sysPropertyApi = {
  property: (params) =>
    request({
      url: 'rest/sysProperty/property',
      method: 'post',
      data: params
    })
}
// AIRobot相关接口
export const knowledgeApi = {
  // 知识库梳妆结构列表
  treeList: (params) =>
    request({
      url: 'rest/knowledge/treeList',
      method: 'post',
      data: params
    }),
    // 云巡智报
    latestEvaluate: (params) =>
      request({
        url: 'rest/evaluateManage/latestEvaluate',
        method: 'post',
        data: params
      })
}
