import { robotImgs } from './robotImgs'

// 动画步骤配置接口
export interface AnimationStep {
  imageKey: keyof typeof robotImgs // 图片键名
  delay: number // 延迟时间（毫秒）
  duration?: number // 持续时间（毫秒），可选
}

// 动画组合配置接口
export interface AnimationSequence {
  id: string // 动画组合ID
  name: string // 动画组合名称
  steps: AnimationStep[] // 动画步骤数组
  loop?: boolean // 是否循环播放
  onStepChange?: (step: AnimationStep, index: number) => void // 步骤变化回调
  onComplete?: () => void // 完成回调
}

// 动画播放器类
export class AnimationPlayer {
  private currentImage: HTMLImageElement | null = null
  private currentSequence: AnimationSequence | null = null
  private isPlaying: boolean = false
  private currentStepIndex: number = 0
  private timers: ReturnType<typeof setTimeout>[] = []

  /**
   * 播放单个动画
   * @param imageKey 图片键名
   * @param container 容器元素
   * @param duration 持续时间（毫秒）
   */
  playSingle(imageKey: keyof typeof robotImgs, container: HTMLElement, duration?: number): void {
    console.log(`[DEBUG] playSingle: 播放 ${imageKey}, duration: ${duration}ms`)

    // 移除 this.stop() 调用，避免干扰序列播放
    // this.stop()

    const imageSrc = robotImgs[imageKey]
    if (!imageSrc) {
      console.warn(`图片资源不存在: ${imageKey}`)
      return
    }

    // 清除当前图片（如果有的话）
    if (this.currentImage) {
      this.currentImage.remove()
      this.currentImage = null
    }

    // 创建图片元素
    const img = new Image()
    img.src = imageSrc
    img.style.width = '100%'
    img.style.height = '100%'
    img.style.objectFit = 'contain'

    // 清空容器并添加图片
    container.innerHTML = ''
    container.appendChild(img)
    this.currentImage = img

    // console.log(`[DEBUG] playSingle: ${imageKey} 已添加到容器`)

    // 注意：duration参数现在由executeStep方法控制，这里不再自动停止
    // 这样可以确保动画步骤能按正确的时序播放
  }

  /**
   * 播放动画组合
   * @param sequence 动画组合配置
   * @param container 容器元素
   */
  playSequence(sequence: AnimationSequence, container: HTMLElement): void {
    // console.log(`[DEBUG] playSequence: 开始播放序列 ${sequence.name}`)

    this.stop()

    this.currentSequence = sequence
    this.isPlaying = true
    this.currentStepIndex = 0

    // console.log(`[DEBUG] playSequence: 状态设置完成, isPlaying: ${this.isPlaying}`)

    this.executeStep(sequence, container, 0)
  }

  /**
   * 执行动画步骤
   * @param sequence 动画组合配置
   * @param container 容器元素
   * @param stepIndex 步骤索引
   */
  private executeStep(sequence: AnimationSequence, container: HTMLElement, stepIndex: number): void {
    console.log(`[DEBUG] executeStep: 开始执行步骤 ${stepIndex + 1}/${sequence.steps.length}, isPlaying: ${this.isPlaying}`)

    if (!this.isPlaying) {
      console.log(`[DEBUG] executeStep: 播放已停止，不执行步骤`)
      return
    }

    if (stepIndex >= sequence.steps.length) {
      console.log(`[DEBUG] executeStep: 步骤索引超出范围，不执行`)
      return
    }

    const step = sequence.steps[stepIndex]
    this.currentStepIndex = stepIndex

    // console.log(`[DEBUG] 执行步骤 ${stepIndex + 1}: ${step.imageKey}, duration: ${step.duration}ms`)

    // 执行当前步骤
    this.playSingle(step.imageKey, container, step.duration)

    // 调用步骤变化回调
    if (sequence.onStepChange) {
      sequence.onStepChange(step, stepIndex)
    }

    // 计算下一步的延迟时间
    const nextStepIndex = stepIndex + 1
    if (nextStepIndex < sequence.steps.length) {
      const nextStep = sequence.steps[nextStepIndex]
      // 使用当前步骤的duration + 下一步的delay来计算总延迟
      const currentDuration = step.duration || 0
      const totalDelay = currentDuration + nextStep.delay

      console.log(
        `[DEBUG] 设置下一步 ${nextStepIndex + 1}: ${nextStep.imageKey}, 延迟: ${totalDelay}ms (当前duration: ${currentDuration}ms + 下一步delay: ${
          nextStep.delay
        }ms)`
      )

      const timer = setTimeout(() => {
        // console.log(`[DEBUG] 延迟结束，执行下一步 ${nextStepIndex + 1}, isPlaying: ${this.isPlaying}`)
        if (this.isPlaying) {
          this.executeStep(sequence, container, nextStepIndex)
        } else {
          console.log(`[DEBUG] 播放已停止，不执行下一步`)
        }
      }, totalDelay)
      this.timers.push(timer)
      // console.log(`[DEBUG] 定时器已设置，ID: ${timer}, 总定时器数量: ${this.timers.length}`)
    } else {
      // 这是最后一个步骤，需要等待当前步骤的duration完成后再执行onComplete
      const currentDuration = step.duration || 0

      if (currentDuration > 0) {
        console.log(`[DEBUG] 最后一个步骤，等待 ${currentDuration}ms 后完成`)
        const timer = setTimeout(() => {
          console.log(`[DEBUG] 所有步骤完成`)
          this.isPlaying = false
          if (sequence.onComplete) {
            sequence.onComplete()
          }

          // 如果配置了循环播放，则重新开始
          if (sequence.loop) {
            setTimeout(() => {
              this.playSequence(sequence, container)
            }, 1000) // 循环间隔1秒
          }
        }, currentDuration)
        this.timers.push(timer)
      } else {
        // 最后一个步骤的duration为0，立即完成
        console.log(`[DEBUG] 所有步骤完成（最后一个步骤duration为0）`)
        this.isPlaying = false
        if (sequence.onComplete) {
          sequence.onComplete()
        }

        // 如果配置了循环播放，则重新开始
        if (sequence.loop) {
          setTimeout(() => {
            this.playSequence(sequence, container)
          }, 1000) // 循环间隔1秒
        }
      }
    }
  }

  /**
   * 停止当前动画
   */
  stop(): void {
    this.isPlaying = false
    this.currentSequence = null
    this.currentStepIndex = 0

    // 清除所有定时器
    this.timers.forEach((timer) => clearTimeout(timer))
    this.timers = []

    // 清除当前图片
    if (this.currentImage) {
      this.currentImage.remove()
      this.currentImage = null
    }
  }

  /**
   * 暂停动画
   */
  pause(): void {
    this.isPlaying = false
  }

  /**
   * 恢复动画
   */
  resume(): void {
    if (this.currentSequence && this.currentImage) {
      this.isPlaying = true
      // 从当前步骤继续执行
      const container = this.currentImage.parentElement
      if (container) {
        this.executeStep(this.currentSequence, container, this.currentStepIndex)
      }
    }
  }

  /**
   * 获取当前播放状态
   */
  getStatus(): {
    isPlaying: boolean
    currentStepIndex: number
    currentSequence: AnimationSequence | null
  } {
    return {
      isPlaying: this.isPlaying,
      currentStepIndex: this.currentStepIndex,
      currentSequence: this.currentSequence
    }
  }
}

// 预定义的动画组合
export const predefinedAnimations: Record<string, AnimationSequence> = {
  // 走进并侧身站立
  walkInAndStand: {
    id: 'walkInAndStand',
    name: '走进并侧身站立',
    steps: [
      { imageKey: '4_1_1左走进', delay: 0, duration: 2000 },
      { imageKey: '1_1左屏左下角_侧身', delay: 0, duration: 0 }
    ]
  },

  // 走进并正面讲解
  walkInAndExplain: {
    id: 'walkInAndExplain',
    name: '走进并正面讲解',
    steps: [
      { imageKey: '4_1_1左走进', delay: 0, duration: 2000 },
      { imageKey: '2_2中屏右下角_正面_讲解_无手势', delay: 0, duration: 0 }
    ]
  },

  // 走进、讲解、敬礼、离开
  fullPerformance: {
    id: 'fullPerformance',
    name: '完整表演：走进、讲解、敬礼、离开',
    steps: [
      { imageKey: '4_1_1左走进', delay: 0, duration: 2000 },
      { imageKey: '3_2中屏右下角_正面_有手势', delay: 0, duration: 3000 },
      { imageKey: '5_1_1中间敬礼', delay: 0, duration: 2000 },
      { imageKey: '4_1_2右跑出', delay: 0, duration: 0 }
    ]
  },

  // 思考后讲解
  thinkAndExplain: {
    id: 'thinkAndExplain',
    name: '思考后讲解',
    steps: [
      { imageKey: '5_2_1正面_思考', delay: 0, duration: 2000 },
      { imageKey: '3_2中屏右下角_正面_有手势', delay: 0, duration: 3000 }
    ]
  }
}

// 创建动画播放器实例
export const animationPlayer = new AnimationPlayer()

// 默认导出
export default animationPlayer
