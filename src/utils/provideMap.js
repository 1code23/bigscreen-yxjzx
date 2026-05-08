export const provideTools = {
  /**
   * @description: 处理显示隐藏
   * @return {*}
   */
  handleHide: {
    provide: (e) => provide('handleHide', e),
    inject: () => inject('handleHide')
  },
  clickModel: {
    provide: (e) => provide('clickModel', e),
    inject: () => inject('clickModel')
  },
  handleClose: {
    provide: (e) => provide('handleClose', e),
    inject: () => inject('handleClose')
  }
}
