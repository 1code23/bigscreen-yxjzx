import ProSelect from '@/components/ProSelect/index.vue'
import ProSelectTreeDistrict from '@/components/ProSelectTreeDistrict/index.vue' // 路格树形控件
import SelectDict from '@/components/SelectDict/index.vue'
export default function plugins(Vue) {
  Vue.component('ProSelectTreeDistrict', ProSelectTreeDistrict)
  Vue.component('ProSelect', ProSelect)
  Vue.component('SelectDict', SelectDict)
}
