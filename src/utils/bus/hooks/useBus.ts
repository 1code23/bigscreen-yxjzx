import { onUnmounted, getCurrentInstance } from 'vue'
import { bus } from '../core'
import type { UseBusReturn } from '../types'

/**
 * 方法总线Hook
 * 提供组件间方法调用的便捷接口
 */
export function useBus(componentId?: string): UseBusReturn {
  const instance = getCurrentInstance()

  // 使用组件实例的唯一标识符
  const componentTypeName = instance?.type?.name || instance?.type?.__name || 'Anonymous'
  const componentUid = instance?.uid || Math.random().toString(36).substr(2, 9)
  const finalComponentId = componentId || `${componentTypeName}_${componentUid}`

  // 标记组件存活
  bus.markComponentAlive(finalComponentId)

  // 组件卸载时自动清理
  onUnmounted(() => {
    bus.cleanupComponent(finalComponentId)
  })

  return {
    /**
     * 注册方法
     */
    registerMethod: (methodKey: string, handler: (...args: unknown[]) => unknown | Promise<unknown>) => {
      bus.registerMethod(finalComponentId, methodKey, handler)
    },

    /**
     * 调用方法（组件存在才会执行）
     */
    callMethod: async <T = unknown>(methodKey: string, ...args: unknown[]) => {
      return bus.callMethod<T>(methodKey, ...args)
    },

    /**
     * 注销方法
     */
    unregisterMethod: (methodKey: string) => {
      bus.unregisterMethod(methodKey)
    }
  }
}
