/*
 * @Author: wangchen wc19881101@qq.com
 * @Date: 2024-06-04 15:52:47
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-07-16 14:45:47
 * @FilePath: \bigscreen-yxjzx\src\utils\request.js
 * @Description:
 *
 */
import router from '@/router/index.js'
import { getToken } from '@/utils/auth'
import lib from '@/utils/lib'
import axios from 'axios'

class RequestManager {
  constructor() {
    // 存储所有请求的 Map
    this.pendingRequests = new Map()
    // 添加白名单数组，白名单中的请求不会被取消
    this.whiteList = ['rest/projectManage/getProjectStructures']
  }

  // 检查是否在白名单中
  isInWhiteList(url) {
    // 移除 baseURL 部分，只比较路径
    const path = url.replace(import.meta.env.VITE_BASE_URL, '')
    return this.whiteList.some((whiteUrl) => path.includes(whiteUrl))
  }

  // 生成请求的唯一键
  generateRequestKey(config) {
    const { url, data } = config
    return [url, JSON.stringify(data)].join('&')
  }

  // 添加请求
  addRequest(config) {
    const controller = new AbortController()

    // 如果在白名单中，只返回 signal，不记录到 pendingRequests
    if (this.isInWhiteList(config.url)) {
      return controller.signal
    }

    const requestKey = this.generateRequestKey(config)
    // 如果存在相同请求，先取消旧的  !!!不用取消，因为有可能相同的请求在两个地方请求的
    // this.removeRequest(config, true)
    this.pendingRequests.set(requestKey, controller)
    return controller.signal
  }

  // 移除请求
  removeRequest(config, complete = false) {
    // 如果在白名单中，不执行取消操作
    if (this.isInWhiteList(config.url)) {
      return
    }

    const requestKey = this.generateRequestKey(config)
    if (this.pendingRequests.has(requestKey)) {
      const controller = this.pendingRequests.get(requestKey)
      controller.abort()
      this.pendingRequests.delete(requestKey)
      if (!complete) {
        console.log('取消请求', requestKey)
      }
    }
  }

  // 添加 all 参数，默认为 false
  removeAllRequests(all = false) {
    this.pendingRequests.forEach((controller, requestKey) => {
      // 如果 all 为 true，直接取消所有请求
      if (all) {
        controller.abort()
        this.pendingRequests.delete(requestKey)
        console.log('取消请求', requestKey)
      } else {
        // 否则检查白名单
        const [url] = requestKey.split('&')
        if (!this.isInWhiteList(url)) {
          controller.abort()
          this.pendingRequests.delete(requestKey)
          console.log('取消请求', requestKey)
        }
      }
    })
    console.log(all ? '已取消所有请求' : '已取消所有非白名单请求')
  }
}

// 创建请求管理器实例
const requestManager = new RequestManager()

// 创建 axios 实例
const service = axios.create({
  timeout: 0,
  baseURL: import.meta.env.VITE_BASE_URL
})

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 添加取消信号
    config.signal = requestManager.addRequest(config)

    // 添加 token
    const token = getToken()
    if (token) {
      config.headers['x-auth-token'] = token
    }

    // 添加项目 ID - 确保所有接口都传 projectId
    if (!config.data) {
      config.data = {}
    }
    if (config.data.projectId === undefined) {
      config.data.projectId = lib.store().screen.projectId
    }
    // if (config.data && config.data.projectId === undefined) {
    //   config.data.projectId = lib.store().screen.projectId
    // }

    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    // 请求成功后移除请求记录
    requestManager.removeRequest(response.config, true)

    const res = response.data
    if (res.status === 1001) {
      router.push({ path: '/login' })
    }
    return res
  },
  (error) => {
    // 请求失败后也需要移除请求记录
    if (error.config) {
      requestManager.removeRequest(error.config, true)
    }

    if (error.name === 'AbortError') {
      return Promise.reject(new Error('请求已被取消'))
    }

    return Promise.reject(error)
  }
)
// 把方法挂载到 lib 上
lib.request.cancelRequest = (config) => requestManager.removeRequest(config)
lib.request.cancelAllRequests = (all = false) => requestManager.removeAllRequests(all)

export default service
