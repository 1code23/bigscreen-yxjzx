import moment from 'moment'

import lib from '@/utils/lib'
/**
 * @description: 获取某个文件夹下的所有图片
 * @param {Objcect} iconModules 异步迭代器对象
 * @return {Objcect} 图片路径对象
 */
export function getIconData(iconModules) {
  const iconData = {}
  const keys = Object.keys(iconModules)
  for (const key of keys) {
    const iconName = key
      .split('/')
      .pop()
      .replace(/\.\w+$/, '')
    iconData[iconName] = iconModules[key].default
  }
  return iconData
}

/**
 * @description: 导入某个文件夹下的所有组件
 * @param {Objcect} modulesFiles 异步迭代器对象
 * @param {Objcect} app 当前组件的vue实例
 */
export function setComponents(modulesFiles, app) {
  const components = {}
  const keys = Object.keys(modulesFiles)
  for (const key of keys) {
    const splitArr = key.split('/')
    // 文件名
    const fileName = splitArr[splitArr.length - 1]
    // 文件夹名
    const folderName = splitArr[splitArr.length - 2]
    // 如果文件名为 index.vue，则使用文件夹名作为组件名称，否则使用文件名作为组件名称
    const componentName = fileName === 'index.vue' ? folderName : fileName.replace(/\.\w+$/, '')
    components[componentName] = modulesFiles[key].default
  }
  app.components = { ...app.components, ...components }
}

/**
 * @description: 获取assets静态资源
 * @param {string} assets文件夹下的路径
 */
export const getAssetsFile = (url) => {
  return new URL(`../assets/${url}`, import.meta.url).href
}

// 生成从minNum到maxNum的随机数
export function randomNum(minNum, maxNum) {
  switch (arguments.length) {
    case 1:
      return parseInt(Math.random() * minNum + 1, 10)
      break
    case 2:
      return parseInt(Math.random() * (maxNum - minNum + 1) + minNum, 10)
      break
    default:
      return 0
      break
  }
}

/**
 * @description: 对数组进行分组
 * @param {*} array 原数组
 * @param {*} groupSize 每组几个
 * @return {*} 分好组的数组
 */
export function groupArray(array, groupSize) {
  const groups = []
  for (let i = 0; i < array.length; i += groupSize) {
    groups.push(array.slice(i, i + groupSize))
  }
  return groups
}

/**
 * @description: 当小数位数为0时，显示整数位  否则保留两位小数
 */
export function formatNumber(number) {
  const roundedNumber = Math.round(number * 100) / 100 // 保留两位小数并四舍五入

  if (Number.isInteger(roundedNumber)) {
    return roundedNumber.toString() // 如果是整数，直接返回整数位
  } else {
    return roundedNumber.toFixed(2) // 如果有小数位，保留两位小数
  }
}
// 把列表数据转换为树形数据
export function treeListUtil(data) {
  const tempMap = {}
  data.forEach((item) => {
    if (!item.leaf) {
      item.children = []
    }
    tempMap[item.id] = item
  })
  const temp = []
  for (const i in tempMap) {
    if (!tempMap[i].parentId) {
      temp.push(tempMap[i])
    } else {
      if (tempMap[tempMap[i].parentId]) {
        const t = tempMap[tempMap[i].parentId]
        if (!t.children) {
          t.children = []
        }
        tempMap[tempMap[i].parentId].children.push(tempMap[i])
      }
    }
  }
  return temp
}
/** 根据字典父code和子code 获取名字 */
export function getNameByCode(code, parentCode) {
  // const dictStore = lib.store.useDictionary()
  const { storeDictionary } = lib.store()
  const dic = storeDictionary.dictMap[parentCode]
  if (!(dic && dic[0])) return ''
  return dic.find((item) => item.code === code) ? dic.find((item) => item.code === code).name : ''
}
export function getListByCode(code) {
  return lib.store().storeDictionary.dictMap[code] || []
}
// 判断object是否相同
export function isObjectEqual(obj1, obj2) {
  // 检查是否为对象以及是否为同一引用
  if (obj1 === obj2) return true
  if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null) {
    return false
  }
  // 获取对象的键并排序，确保比较顺序一致
  const keys1 = Object.keys(obj1).sort()
  const keys2 = Object.keys(obj2).sort()

  // 如果键的数量不同，则对象不同
  if (keys1.length !== keys2.length) return false

  // 遍历键，递归比较每个键对应的值
  for (let key of keys1) {
    if (!keys2.includes(key) || !isObjectEqual(obj1[key], obj2[key])) {
      return false
    }
  }

  return true
}
export function getMonthStartAndEnd(year, month) {
  // 注意：moment 的月份是从 0 开始的，所以 0 表示 1 月，1 表示 2 月，依此类推
  const startDate = moment([year, month - 1])
    .startOf('month')
    .format('YYYY-MM-DD HH:mm:ss')
  const endDate = moment([year, month - 1])
    .endOf('month')
    .format('YYYY-MM-DD HH:mm:ss')

  return {
    startDate,
    endDate
  }
}
// 替换数组相同id
export function replaceObjectsBy(targetArray, sourceArray, key = 'id') {
  return targetArray.map((targetObj) => {
    // 查找源数组中与目标对象 id 相同的对象
    const sourceObj = sourceArray.find((sourceObj) => sourceObj[key] === targetObj[key])

    // 如果找到匹配的对象，则返回源对象，否则返回目标对象
    return sourceObj ? { ...sourceObj } : targetObj
  })
}

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * @description: 复制文本到剪切板
 * @param {String} text 需要复制的文本
 */
export function copyText(text) {
  // 复制结果
  let copyResult = true
  // 创建一个input元素
  const inputDom = document.createElement('textarea')
  // 设置为只读 防止移动端手机上弹出软键盘
  inputDom.setAttribute('readonly', 'readonly')
  // 给input元素赋值
  inputDom.value = text
  // 将创建的input添加到body
  document.body.appendChild(inputDom)
  // 选中input元素的内容
  inputDom.select()
  // 执行浏览器复制命令
  // 复制命令会将当前选中的内容复制到剪切板中（这里就是创建的input标签中的内容）
  // Input要在正常的编辑状态下原生复制方法才会生效
  const result = document.execCommand('copy')
  if (!result) copyResult = false
  // 复制操作后再将构造的标签 移除
  document.body.removeChild(inputDom)
  // 返回复制操作的最终结果
  return copyResult
}
