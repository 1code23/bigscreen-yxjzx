/*
 * @Author: lugege 2307332659@qq.com
 * @Date: 2024-05-20 09:41:48
 * @LastEditors: wangjialing
 * @LastEditTime: 2025-03-20 11:36:22
 * @FilePath: \bigscreen-yxjzx\src\router\index.js
 * @Description:
 *
 */
import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Screen',
    component: () => import('@/views/Screen/index.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login/index.vue')
  },
  {
    path: '/center',
    name: 'Center',
    component: () => import('@/views/Center/index.vue')
  },
  {
    path: '/mapTest',
    name: 'MapTest',
    component: () => import('@/views/test/mapTest.vue')
  },
  {
    path: '/test',
    name: 'Test',
    component: () => import('@/views/test/index.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
