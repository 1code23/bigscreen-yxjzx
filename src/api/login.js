/*
 * @Description: 登录相关接口
 * @Autor: qian
 * @Date: 2023-06-13 15:08:20
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-07-16 14:37:15
 */
import request from '@/utils/request'

export function login() {
  return {
    loginByUsername: (param) =>
      request({
        url: '/login',
        method: 'post',
        data: param
      })
  }
}

export function loginByUsername(data, k, captchaK) {
  const params = {
    url: 'login/in',
    method: 'post',
    data: data,
    headers: {}
  }
  if (k) {
    params.headers['prv-k'] = k
  }
  if (captchaK) {
    params.headers['captcha-k'] = captchaK
  }
  return request(params)
}
export function getPub(param, k) {
  return request({
    url: 'rest/auth/getPub',
    method: 'post',
    data: param
  })
}
