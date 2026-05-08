import EngineController from '../index'
const BimEngine = window.BimEngine

export const onClick = (_this: EngineController, func: (args: any) => void) => {
  _this.inputListener.setInput(BimEngine.InputType.LEFT_CLICK, async (windPt2) => {
    func(windPt2)
  })
}
