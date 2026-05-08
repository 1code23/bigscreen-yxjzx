# MapPopWindow.js 使用说明

> MapPopWindow弹窗使用介绍

### 创建弹窗 createPopWindow
> 详细介绍
```js
createPopWindow(componentName, options, data, popComponent = 'MapPopWindow')

注: 只有组件路径 componentName 为必填项

/**
 * @description: 函数式创建弹出层
 * @param {string} componentName  - 组件路径，如:DemoWindow/index.vue，也可以使用DemoWindow则默认会取该目录下的index.vue组件
 
 * @param {Object} options  -配置参数
 * @param {string} [options.left] -离左侧距离
 * @param {string} [options.right] -离右侧距离
 * @param {string} [options.top] - 离顶部距离
 * @param {string} [options.id] - divId默认会生成一串字符串 用于单个清除
 * @param {string} [options.tag] - 给节点添加标签，用于统一清除
 * @param {string} [options.appendParent] - 弹出框组件的挂载父容器的Id，传入app，则挂载到#App   如果传入：body,则挂载到body中  默认为popUpRoot，大屏中间
 * @param {Array} [options.appContext]  - 上下文，如果需要继承main.js中app的上下文，  const { appContext } = getCurrentInstance()
 * @param {Array} [options.clickable]  - 是否可以点击
 
 * @param {Object} data  - 数据 传递给子组件的数据
 
 * @param {string} popComponent - 弹出的组件  默认为MapPopWindow
 *  */

```

> 示例

```js
1. 新建组件

在 'MapPopupWindow/Components' 中创建组件 比如文件夹: 'MapPopupWindow/Components/AssetDetails/index.vue'

2. 调用方法，创建弹出层

// 引入创建和销毁弹出层的方法
import { createPopWindow, removeDialog, removeDialogById } from '@/views/Screen/MapPopupWindow/MapPopWindow.js'

// 配置参数
const options = {
    left: '10px',
    top: '10px',
    // appendParent: 'body', // 默认是 'popUpRoot' 大屏中间
    // tag: 'test-tag' // 默认是 'popUpRoot' 大屏中间
}
// 传递给子组件的数据
const data = {
  name: '测试',
  age: 18
}

// 创建弹出层
const { id, handleDestroy } = createPopWindow('AssetDetails', options, data)

// 销毁弹出层 三种方法
1. handleDestroy() // 调用本身的销毁方法
2. removeDialogById(id) // 根据id清除弹出层
3. removeDialog('test-tag') // 清除相同tag的弹窗，如果不传则清除全部除
```