// import {  commonalityApi } from '@JT/api'
// const {getDictMap,getServerUrl} = commonalityApi

import { commonApi, sysPropertyApi } from '@/api/index'
import { defineStore } from 'pinia'
const useDictionary = defineStore('dictionary', {
  state: () => ({
    // fileUrl: '',//文件前缀url
    // dealDictMap:{},
    dictMap: {}, // 字典
    fileUrl: null, // 前缀
    // #region 大图预览
    showBigImgList: [],
    showBigImgInitialIndex: 0, // 大图预览初始下标
    userInfo: {}, // 用户信息
    configInfo: {
      serverUrl: '',
      appId: '',
      secret: '',
      projectId: '',
      baseUrl: '',
      useUe: true
    } // 配置信息
    // #endregion 大图预览
  }),
  getters: {
    // fileUrlGetter: (state) => state.fileUrl,
    // dictMapGetter: (state) => state.dictMap
  },
  actions: {
    // #region 大图预览
    DIALOG_IMG(params, index = 0) {
      const state = this
      state.showBigImgList = params
      state.showBigImgInitialIndex = index
    },
    // #endregion 大图预览

    setDictMap() {
      // 获取字典
      return new Promise((resolve, reject) => {
        commonApi.getDictMap({}).then((res) => {
          if (res.success) {
            this.dictMap = res.result
            resolve(res.result)
          }
        })
      })
    },
    // #region 文件前缀
    async setFileUrl() {
      const res = await commonApi.getServerUrl()
      if (res.success) {
        this.fileUrl = res.result
      }
    },
    getUserInfo() {
      commonApi.getUserInfo({}).then((res) => {
        if (res.success) {
          this.userInfo = res.result
        }
      })
    },
    getConfigInfo() {
      sysPropertyApi.property({ code: 'engine_sdk' }).then((res) => {
        if (res.success && res.result?.value) {
          this.configInfo = JSON.parse(res.result.value)
        }
      })
    }
    // #endregion 文件前缀
    // setDictMap() {//获取字典
    //   return new Promise((resolve, reject) => {
    //     getDictMap().then(response => {
    //       if (response.success) {
    //         const dealDictMap = {}
    //         Object.entries(response.result).forEach(item => {
    //           const value = {}
    //           item[1].forEach(it => {
    //              value[it.code] = it.name
    //           })
    //           dealDictMap[item[0]] = value
    //         })
    //         this.dealDictMap = dealDictMap
    //         this.dictMap = response.result
    //         resolve(response.result)
    //       }
    //     })
    //   })
    // },
    // setFileUrl() {//获取文件前缀
    //   getServerUrl().then(response => {
    //     if (response.success) {
    //       this.fileUrl = response.result
    //     }
    //   })
    // },
  },
  persist: {
    enabled: true,
    strategies: [
      {
        key: 'YXJ_base_data',
        storage: localStorage,
        paths: ['dictMap', 'fileUrl', 'userInfo']
      }
    ]
  }
})

export default useDictionary
