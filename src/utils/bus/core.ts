import { ref } from 'vue'
import type { RegisteredMethod } from './types'

class SimpleMethodBus {
  private methods: Map<string, RegisteredMethod> = new Map()
  private aliveComponents: Set<string> = new Set()
  private callTimes = ref<Map<string, number>>(new Map())

  markComponentAlive(componentId: string): void {
    this.aliveComponents.add(componentId)
  }

  cleanupComponent(componentId: string): void {
    this.methods.forEach((item, key) => {
      if (item.componentId === componentId) this.methods.delete(key)
    })
    this.aliveComponents.delete(componentId)
  }

  registerMethod(
    componentId: string,
    methodKey: string,
    handler: (...args: unknown[]) => unknown | Promise<unknown>
  ): void {
    this.methods.set(methodKey, { componentId, methodKey, handler, registeredAt: Date.now() })
  }

  unregisterMethod(methodKey: string): void {
    this.methods.delete(methodKey)
  }

  async callMethod<T = unknown>(methodKey: string, ...args: unknown[]): Promise<T | null> {
    const item = this.methods.get(methodKey)
    if (!item) return null
    if (!this.aliveComponents.has(item.componentId)) {
      this.methods.delete(methodKey)
      return null
    }
    try {
      const result = await item.handler(...args)
      const map = new Map(this.callTimes.value)
      map.set(methodKey, (map.get(methodKey) || 0) + 1)
      this.callTimes.value = map
      return result as T
    } catch (e) {
      console.error(`[bus] callMethod failed: ${methodKey}`, e)
      return null
    }
  }
}

export const bus = new SimpleMethodBus()


