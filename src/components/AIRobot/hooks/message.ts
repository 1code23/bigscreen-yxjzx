import CreateMqtt from '@/utils/mqtt.js'

export const useMessage = () => {
    // #region mqtt

    let PublicMqtt = null
    const startMqtt = () => {
      // val = 订阅地址
      // 设置订阅地址
      PublicMqtt = new CreateMqtt('screenAi')
      // 初始化mqtt
      PublicMqtt.init()
      // 链接mqtt
      PublicMqtt.link()
      // isSendToUe.value = false
      getMessage()
    }
    // 获取订阅数据
    let listening = false // 正在监听
    const getMessage = () => {
      PublicMqtt.value.client.on('message', (topic, message) => {
        const str = message.toString()
        console.log(str, '返回的数据')
        if (str.includes('检测到唤醒词')) {
          stopAudio()
          handleCancel()
          listening = true
          showSender.value = false
          reply.value = '我在'
          audioList.我在.play()
          lib.bus.busAIButtons.emit(false)
        }
        if (listening) {
          if (str.includes('实时识别')) {
            inputValue.value = str.slice(str.indexOf('实时识别:') + 5)
          } else if (str.includes('最终句子:')) {
            const str1 = str.slice(str.indexOf('最终句子:') + 5)
            if (str1.includes('作业') && str1.includes('场景') && (str1.includes('监管') || str1.includes('监控'))) {
              if (str1.includes('介绍')) {
                handleTest3()
              } else {
                handleTest2()
              }
            } else if (str1.includes('继续介绍')) {
              handleTest5()
            } else if (str1.includes('统计') && str1.includes('作业')) {
              handleTest4()
            } else if (str1.includes('建议')) {
              reply.value = ''
              submitLoading.value = true
              audioList.好的.play()
              setTimeout(() => {
                submitLoading.value = false
              }, 6000)
              lib.bus.busAIButtons.emit(true, str1)
            }
            // inputValue.value = str.slice(str.indexOf('最终句子:') + 5)
            listening = false
            // handleSubmit()
          }
        }
      })
    }
    // 取消MQTT订阅
    const unsubscribe = () => {
      // 如果页面并没有初始化MQTT，无需取消订阅
      if (PublicMqtt.value) {
        PublicMqtt.value.unsubscribes()
        PublicMqtt.value.over()
      }
    }

    onMounted(() => {
      startMqtt()
    })
    onUnmounted(() => {
      unsubscribe()
    })

    // #endregion
}
