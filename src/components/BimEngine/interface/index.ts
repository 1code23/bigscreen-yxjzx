// import CZMLSchema from 'motor-ts/Interface/CZMLSchema'
import type { CZMLSchema, ModTagInstance } from 'BimEngine'

/* 撒点配置项 */
export interface OverlayOp extends CZMLSchema {
  /** 点击事件 */
  onClick?: () => void
  [key: string]: any
}

export interface TagItem {
  /**标签实例 */
  tagInstance: ModTagInstance
  /**标签，用来批量删除等操作 */
  tag: string
}
