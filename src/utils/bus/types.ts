// 组件方法注册项（最小化）
export interface RegisteredMethod {
  componentId: string
  methodKey: string
  handler: (...args: unknown[]) => unknown | Promise<unknown>
  registeredAt: number
}
// Hook返回类型（最小化）
export interface UseBusReturn {
  registerMethod: (methodKey: string, handler: (...args: unknown[]) => unknown | Promise<unknown>) => void
  callMethod: <T = unknown>(methodKey: string, ...args: unknown[]) => Promise<T | null>
  unregisterMethod: (methodKey: string) => void
}
