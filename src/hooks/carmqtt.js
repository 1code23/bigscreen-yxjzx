import * as mqtt from 'mqtt/dist/mqtt.min.js'

// 封装一个类（可直接cv）
class CreateMqtt {
  // 创建公共变量
  static url // mqtt地址
  static oldSubscribe // 取消订阅准备
  static subscribe // 订阅地址
  static client // mqtt公共变量
  // 接受床底来的数据
  constructor(subscribe) {
    console.log(subscribe, '订阅地址')
    // 获取传递来的订阅地址
    this.subscribe = subscribe
    // this.url = 'ws://172.16.216.32:10000/mqtt'
    this.url = 'ws://172.16.192.116:10000/mqtt'
  }

  // 初始化mqtt
  init() {
    const options = {
      clean: true, // true: 清除会话, false: 保留会话
      connectTimeout: 4000 // 超时时间
    }
    this.client = mqtt.connect(this.url, options)
    this.client.on('error', (error) => {})
    this.client.on('reconnect', (error) => {})
  }
  // 取消订阅
  unsubscribes() {
    this.client.unsubscribe(this.subscribe, (error) => {
      if (!error) {
        console.log(this.subscribe, '取消订阅成功')
      } else {
        console.log(this.subscribe, '取消订阅失败')
      }
    })
  }
  // 结束链接
  over() {
    this.client.end()
  }
  // 链接
  link() {
    this.client.on('connect', (e) => {
      this.client.subscribe(this.subscribe, (error) => {
        // 在js代码中最简单的抛出异常方法
        if (!error) {
          console.log('订阅成功')
        } else {
          console.log('订阅失败')
        }
      })
    })
  }
  // 收到的消息
  get(call) {
    this.client.on('message', (topic, message) => {
      console.log('收到消息：', message.toString())
      call(message.toString())
    })
  }
}
export default CreateMqtt
