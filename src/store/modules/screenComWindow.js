import { defineStore } from 'pinia'

const useScreenComWindowStore = defineStore('screenComWindowData', {
  state: () => ({
    screenComArr: [],
    screenPopArr: []
  }),
  getters: {},
  actions: {}
})

export default useScreenComWindowStore
