<!--
 * @Description: 登录页面
 * @Autor: qian
 * @Date: 2023-06-12 17:40:14
 * @LastEditors: wangmaofa 2399228184@qq.com
 * @LastEditTime: 2025-09-01 14:29:35
-->
<template>
  <div class="login">
    <div class="top">
      <span class="title">城市基础设施智慧巡检</span>
    </div>
    <div class="container">
      <div class="title">云巡检中心登录</div>
      <el-form class="login-from" ref="loginFormRef" :model="loginForm" :rules="loginRules">
        <el-form-item prop="username">
          <span class="svg-container svg-container_login">
            <img src="@/assets/Login/user.png" alt="" />
          </span>
          <el-input v-model="loginForm.username" placeholder="请输入账号" />
        </el-form-item>
        <el-form-item prop="password">
          <span class="svg-container svg-container_login">
            <img src="@/assets/Login/psd.png" alt="" />
          </span>
          <el-input v-model="loginForm.password" placeholder="请输入密码" type="password" show-password></el-input>
        </el-form-item>
        <div class="captcha">
          <el-form-item class="captcha-text" prop="captcha">
            <span class="svg-container svg-container_login">
              <img src="@/assets/Login/yzm.png" alt="" />
            </span>
            <el-input type="text" v-model="loginForm.captcha" auto-complete="off" placeholder="请输入验证码" />
          </el-form-item>
          <img class="captcha-img" :src="captchaUrl" @click="getCaptcha" />
        </div>
        <!-- <el-checkbox v-model="checkedPsd">记住账号密码</el-checkbox> -->
        <div class="flex justify-around mt30">
          <div class="primary" @click="handleLogin()">登录</div>
          <div class="reset" @click="reset()">重置</div>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
  import { reactive, ref, toRefs } from 'vue'
  import { useRouter } from 'vue-router'

  import { login } from '@/api/login.js'
  import { setToken } from '@/utils/auth'
  import { ElForm, ElMessage } from 'element-plus'
  import { v4 as uuidv4 } from 'uuid'
  export default {
    name: 'Login'
  }
</script>
<script setup>
  import lib from '@/utils/lib'

  const router = useRouter()
  const { storeUser } = lib.store()
  const loginFormRef = ref(ElForm)
  const { storeDictionary } = lib.store()
  const state = reactive({
    checkedPsd: false,
    loginForm: {
      username: '',
      password: '',
      captcha: '',
      captchaKey: uuidv4()
    },
    loginRules: {
      username: [{ required: true, trigger: 'blur', message: '用户名不能为空' }],
      password: [{ required: true, trigger: 'blur', validator: validatePassword }],
      captcha: [{ required: true, trigger: 'blur', message: '请输入验证码' }]
    },
    captchaUrl: '',
    loading: false
  })
  const { loginForm, loginRules, loading, checkedPsd, captchaUrl } = toRefs(state)

  // 密码校验
  function validatePassword(rule, value, callback) {
    if (value.length < 6) {
      callback(new Error('密码长度不低于六位'))
    } else if (value.length > 30) {
      callback(new Error('密码长度不高于三十位'))
    } else {
      callback()
    }
  }
  // 点击登录
  function handleLogin() {
    loginFormRef.value.validate((valid) => {
      if (valid) {
        loading.value = true
        storeUser.LoginByUsernameNew(state.loginForm).then(async (res) => {
          if (res.success) {
            setToken(res.result)
            await storeDictionary.setDictMap()
            await storeDictionary.setFileUrl() // 获取前缀
            await storeDictionary.getUserInfo()
            await storeDictionary.getConfigInfo()
            router.push({ path: '/' })
          } else {
            // 登录失败，刷新验证码并清空输入
            state.loginForm.captchaKey = uuidv4()
            state.loginForm.captcha = ''
            getCaptcha()
          }
          ElMessage({
            message: res.message,
            type: res.success ? 'success' : 'warning'
          })
          loading.value = false
        }).catch((err) => {
          ElMessage({
            message: err.message,
            type: 'warning'
          })
          // 异常时同样刷新验证码并清空输入
          state.loginForm.captchaKey = uuidv4()
          state.loginForm.captcha = ''
          getCaptcha()
        })
        // login()
        //   .loginByUsername(state.loginForm)
        //   .then(async (res) => {
        //     if (res.success) {
        //       setToken(res.result)
        //       await storeDictionary.setDictMap()
        //       await storeDictionary.setFileUrl() // 获取前缀
        //       await storeDictionary.getUserInfo()
        //       router.push({ path: '/' })
        //     }
        //     ElMessage({
        //       message: res.message,
        //       type: res.success ? 'success' : 'warning'
        //     })
        //     loading.value = false
        //   })
      }
    })
  }
  // 重置
  function reset() {
    loginForm.value.username = ''
    loginForm.value.password = ''
    loginForm.value.captcha = ''
  }
  // 获取验证码
  function getCaptcha() {
    captchaUrl.value = `${import.meta.env.VITE_BASE_URL}rest/auth/captcha?width=600&hight=200&k=${state.loginForm.captchaKey}&t=${Date.now()}&codeCount=4&lineCount=13`
  }
  onMounted(() => {
    getCaptcha()
  })
</script>
<style lang="scss" scoped>
  .login {
    position: relative;
    width: $screen-width;
    height: $screen-height;
    font-size: 28px;
    background: url('@/assets/Login/bigBg.png');
    background-size: 100% 100%;
    .top {
      position: absolute;
      z-index: 999;
      display: flex;
      width: $screen-width;
      height: $screen-top-height;
      background: url('@/assets/images/headerTop.png') no-repeat center;
      background-size: cover;
      .title {
        display: inline-block;
        margin: auto;
        font-family: PangMenZhengDao, PangMenZhengDao;
        font-size: 96px;
        font-weight: 400;
        line-height: 56px;
        color: #ffffff;
        text-align: center;
        text-shadow: 0 0 18px #00d1ff;
        text-transform: none;
      }
    }
    .container {
      position: absolute;
      top: 624px;
      left: 1474px;
      width: 894px;
      height: 616px;
      background: url('@/assets/Login/background.png') no-repeat;
      .title {
        padding-top: 30px;
        font-size: 36px;
        color: #ffffff;
        text-align: center;
      }
    }
    .login-from {
      position: absolute;
      top: 129px;
      left: 141px;
    }
    :deep(.el-input, .el-input--prefix) {
      width: 567px;
      height: 56px;

      --el-border-color: transparent;

      border: 1px solid transparent;
      border-radius: 5px;
    }
    :deep(.el-input__wrapper) {
      background-color: #00283e;
    }
    :deep(.el-input__inner) {
      font-size: 28px;
      color: #17638e;
    }
    :deep(.el-input__prefix) {
      left: 41px;
    }
    :deep(.el-form-item) {
      margin-bottom: 48px;
      background-color: #00283e;
      border: 2px solid #01a3fe;
    }
    :deep(.el-form-item__error) {
      font-size: 28px;
    }
    :deep(.el-checkbox__inner) {
      width: 20px;
      height: 20px;
    }
    :deep(.el-checkbox__label) {
      font-family: 'Alibaba PuHuiTi';
      font-size: 28px;
      font-weight: 400;
      color: #8ac8eb;
    }
    .svg-container {
      display: inline-block;
      width: 56px;
      padding: 6px 5px 6px 15px;
      color: white;
      vertical-align: middle;
      &_login {
        font-size: 20px;
      }
    }
    .captcha {
      position: relative;
      .captcha-img {
        position: absolute;
        top: 7px;
        right: 27px;
        width: 133px;
        height: 50px;
        cursor: pointer;
      }
    }
    .primary {
      width: 172px;
      height: 52px;
      font-family: 'Alibaba PuHuiTi';
      font-size: 28px;
      font-weight: 400;
      line-height: 52px;
      color: #ffffff;
      text-align: center;
      cursor: pointer;
      background: url('@/assets/Login/primary.png') no-repeat;
    }
    .reset {
      width: 172px;
      height: 52px;
      font-family: 'Alibaba PuHuiTi';
      font-size: 28px;
      font-weight: 400;
      line-height: 52px;
      color: #ffffff;
      text-align: center;
      cursor: pointer;
      background: url('@/assets/Login/reset.png') no-repeat;
    }
  }
</style>
