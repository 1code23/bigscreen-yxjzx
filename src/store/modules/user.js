import { getPub, loginByUsername } from '@/api/login.js'
import { encrypt } from '@/utils/rsa.js'
import { defineStore } from 'pinia'
import { v4 as uuidv4 } from 'uuid'
const useDictionary = defineStore('user', {
  state: () => ({}),
  getters: {},
  actions: {
    // 加密登录
    async LoginByUsernameNew(userInfo) {
      if (!userInfo.loginWay) {
        userInfo.username = userInfo.username.trim()
      }
      const params = {
        ...userInfo
      }
      const uuid = uuidv4()
      const pubRes = await getPub({ k: uuid })
      if (pubRes.success && pubRes.result) {
        const publicKey = pubRes.result
        // 使用公钥加密密码
        const password = encrypt(publicKey, params.password)
        params.password = password
      }

      return new Promise((resolve, reject) => {
        loginByUsername(params, uuid, params.captchaKey)
          .then((response) => {
            if (response.success) {
              // setToken(response.result)
              resolve(response)
            } else {
              reject(response)
              // window.location.href = Vue.prototype.zyLoginOutUrl
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    }
  },
  persist: {
    enabled: true
  }
})

export default useDictionary
