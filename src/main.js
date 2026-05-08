import { createApp } from 'vue'
import * as echarts from 'echarts'

import App from './App.vue'

import '@/assets/font/font.css' // 引入字体

import '@/style/style.scss'
import 'element-plus/dist/index.css'
import './permission.js'
import 'animate.css'
// import '@Common/style/common.css'
import '@/style/common.css'
import 'vue3-video-play/dist/style.css' // 引入css
import 'virtual:uno.css'
import 'znyg-frontend-common/theme-default/index.css'
import plugins from './components/index'
import router from './router'
// import directives from '@Common/directives' // 全局指令
import directives from '@/directives' // 全局指令
import autoScroll from '@/directives/autoScroll' // 自动滚动指令
// import { createPinia } from 'pinia'
import pinia from '@/store/store'
import lib from '@/utils/lib'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import Vue3BaiduMapGL from 'vue3-baidu-map-gl'
// import vue3videoPlay from 'vue3-video-play' // 引入组件
import znygCim from 'znyg-cim-pro'
import znyg from 'znyg-frontend-common'
const app = createApp(App)
// console.log(import.meta.env.VITE_BASE_URL, process.env.NODE_ENV)

// if (process.env.NODE_ENV !== 'development') {
//   // 只在开发环境打印到控制台
//   console.log = function() {}
//   console.error = function() {}
// }
app.use(znyg)
app.use(znygCim)
app.use(plugins)
app.use(ElementPlus, { locale: zhCn })
app.use(router)
// app.use(vue3videoPlay)
// app.use(createPinia())
app.use(pinia)
// app.use(BinDatav)
app.use(directives)
app.directive('auto-scroll', autoScroll)
app.use(Vue3BaiduMapGL, {
  ak: 'oUK5RZTmHLXqze2cgeaqbvDZsjuhwGg9',
  plugins: ['TrackAnimation']
})
app.config.globalProperties.$echarts = echarts
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.mount('#app')
const { storeDictionary } = lib.store()

nextTick(async () => {
  await storeDictionary.setDictMap() // 获取字典
  await storeDictionary.setFileUrl() // 获取前缀
  await storeDictionary.getConfigInfo() // 获取配置信息
})

