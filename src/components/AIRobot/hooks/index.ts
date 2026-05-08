import { computed, onMounted, onUnmounted, ref } from 'vue'

import { animationPlayer, AnimationSequence } from '../helper/animationPlayer'
import { audioControl, playAudio } from '@/components/AIRobot/helper/robotAudios'
import { useBus } from '@/utils/bus'
import lib from '@/utils/lib'

export const useRobotSteps = (
  robotPosition: Ref<{ top: string; left: string }>,
  robotContainer: Ref<HTMLElement>,
  content: Ref<string>,
  highlightBorderStyle: Ref<{ top?: string; left?: string; width?: string; height?: string; display?: string }>,
  typewriterInterval: Ref<number>,
  speechBubbleStyle: Ref<{ left?: string; right?: string; top?: string; maxWidth?: string }>
) => {
  const { registerMethod, callMethod } = useBus()
  // 在内部定义动画类型，默认为 'steps'
  const stepsTypeRef = ref<string>('step1')
  const audioParams = {
    speechRate: 40,
    volume: 100,
    pitchRate: 50,
    sampleRate: 16000
  }

  // 确保字幕气泡的默认样式（每步重置为基准默认值）
  const ensureDefaultSpeechBubbleStyle = () => {
    speechBubbleStyle.value = {
      right: '-780px',
      left: 'auto',
      top: '0px',
      maxWidth: '800px'
    }
  }

  /**
   * 机器人动画
   */
  const steps = [
    // {
    //   position: { top: '30vh', left: '850px' },
    //   animationSequence: {  
    //     id: 'step1',
    //     name: '开场白',
    //     steps: [{ imageKey: '5_1_1中间敬礼' }]
    //   },
    //   content: '',
    //   duration: 8000,
    //   highlightBorderStyle: { display: 'none' },
    //   onStart: () => {
    //     // setTimeout(() => {
    //     //   content.value = '我是小智，您的智慧向导！非常荣幸为您介绍。'
    //     //   playAudio.介绍词1()
    //     // }, 1500)
    //   }
    // },
    {
      position: { top: '320px', left: '850px' },
      animationSequence: {
        id: 'step2',
        name: '病害屏开场白',
        steps: [{ imageKey: '2_2中屏右下角_正面_讲解_无手势' }]
      },
      content:
        '下面由小智为大家介绍“智城云巡”的病害闭环管理场景。',
      duration: 6000,
      onStart: () => {
        playAudio.病害屏开场白()
        // 注册一个方法：设置病害页资产类型为“混凝土沥青路面”，并调用
        setTimeout(() => {
          callMethod(lib.busEnum.设置病害资产类型)
        }, 5000)
      }
    },
    {
      position: { top: '320px', left: '850px' },
      animationSequence: {
        id: 'step3',
        name: '病害总览与统计',
        steps: [{ imageKey: '3_3右屏右下角_侧身_讲解_有手势' }]
      },
      content:
        '左侧面板为病害总览与统计，我们可查看项目上的累计病害线索数、累计已校核病害数。',
      duration: 9000,
      highlightBorderStyle: {
        top: '152px',
        left: '0px',
        width: '880px',
        height: '520px',
        display: 'block'
      },
      onStart: async () => {
        playAudio.病害屏左侧面板()
        await lib.utils.sleep(1000)
      }
    },
    {
      position: { top: '900px', left: '850px' },
      animationSequence: {
        id: 'step4',
        name: '中间',
        steps: [{ imageKey: '3_3右屏右下角_侧身_讲解_有手势' }]
      },
      content:
        '根据病害的类型进行统计分析，掌握路面的高发病害。',
      duration: 6000,
      highlightBorderStyle: {
        top: '680px',
        left: '0px',
        width: '880px',
        height: '740px',
        display: 'block'
      },
      onStart: async () => {
        playAudio.病害类型统计()
        await lib.utils.sleep(1000)
      }
    },
    {
      position: { top: '1650px', left: '850px' },
      animationSequence: {
        id: 'step5',
        name: '右进',
        steps: [{ imageKey: '3_3右屏右下角_侧身_讲解_有手势' }]
      },
      content: '我们也会基于病害的位置进行空间分布统计，指导养护单位集中维修，避免频繁占道。',
      duration: 7000,
      highlightBorderStyle: {
        top: '1420px',
        left: '0px',
        width: '880px',
        height: '740px',
        display: 'block'
      },
      onStart: async () => {
        playAudio.病害空间分布()
        await lib.utils.sleep(2000)
      }
    },
    // 过渡动画-start
    {
      position: { top: '1650px', left: '850px' },
      animationSequence: {
        id: 'step6',
        name: '过场动画',
        steps: [{ imageKey: '4_2_2消失出' }]
      },
      duration: 1000
    },
    // {
    //   position: { top: '1830px', left: '850px' },
    //   animationSequence: {
    //     id: 'step7',
    //     name: '过场动画',
    //     steps: [{ imageKey: '4_2_1帽子入' }]
    //   },
    //   duration: 1000
    // },
    // 过渡动画-end
    // ---病害屏右侧---
    {
      position: { top: '320px', left: '2750px' },
      animationSequence: {
        id: 'step8',
        name: '病害修复统计',
        steps: [{ imageKey: '3_1左屏左下角_侧身_讲解' }]
      },
      content:
        '除了总览统计，右侧面板我们还会对每一条病害进行闭环监管。我们可查看项目上的累计已派单的病害数以及累计已修复的病害数。',
      duration: 12000,
      speechBubbleStyle: {
        left: '-780px'
      },
      highlightBorderStyle: {
        top: '160px',
        left: '2960px',
        width: '880px',
        height: '500px',
        display: 'block'
      },
      onStart: async () => {
        playAudio.病害修复统计()
        await lib.utils.sleep(1000)
      }
    },
    {
      position: { top: '970px', left: '2750px' },
      animationSequence: {
        id: 'step9',
        name: '病害修复跟踪',
        steps: [{ imageKey: '3_1左屏左下角_侧身_讲解' }]
      },
      content:
        '全周期跟踪病害修复统计数据，掌握已修复及未修复病害数量趋势。',
      duration: 7000,
      speechBubbleStyle: {
        left: '-780px'
      },
      highlightBorderStyle: {
        top: '680px',
        left: '2960px',
        width: '880px',
        height: '740px',
        display: 'block'
      },
      onStart: async () => {
        playAudio.病害修复跟踪()
        await lib.utils.sleep(1000)
      }
    },
    {
      position: { top: '970px', left: '2750px' },
      animationSequence: {
        id: '转场动画-消失出',
        name: '消失出',
        steps: [{ imageKey: '4_2_2消失出' }]
      },
      content: '',
      duration: 1000
    },
    {
      position: { top: '1000px', left: '2550px' },
      animationSequence: {
        id: '转场动画——帽子入',
        name: '帽子入',
        steps: [{ imageKey: '4_2_1帽子入' }]
      },
      content: '',
      duration: 1000,
      onStart: async () => {
        await lib.utils.sleep(1500)
      }
    },
    {
      position: { top: '1000px', left: '2550px' },
      animationSequence: {
        id: 'step10',
        name: '病害点',
        steps: [{ imageKey: '3_3右屏右下角_侧身_讲解_有手势' }]
        },
      duration: 2500,
      speechBubbleStyle: {
        right: '-780px'
      },
      highlightBorderStyle: {
        display: 'none'
      },
      onStart: async () => {
        playAudio.病害点()
        await callMethod(lib.busEnum.模拟点击指定病害点)
      }
    },
    {
      position: { top: '1000px', left: '2550px' },
      animationSequence: {
        id: 'step11',
        name: '病害点框选',
        steps: [{ imageKey: '3_3右屏右下角_侧身_讲解_有手势' }]
      },
      content:
        '针对每一条病害，派单时我们基于城市运营多年的养护经验，对病害的维修策略进行推荐，并判断风险等级、定义处置时效。',
      duration: 11000,
      speechBubbleStyle: {
        right: '-780px'
      },
      highlightBorderStyle: {
        // 居中显示高亮框（按当前尺寸居中，2K屏）
        top: '980px',
        left: '1820px',
        // transform: 'translate(-50%, -50%)',
        width: '200px',
        height: '200px',
        display: 'block'
      },
      onStart: async () => {
        setTimeout(() => {
          callMethod(lib.busEnum.框选指定病害点)
        }, 11000)
      }
    },
    {
      position: { top: '1000px', left: '2550px' },
      animationSequence: {
        id: 'step12',
        name: '病害点右侧流程',
        steps: [{ imageKey: '3_3右屏右下角_侧身_讲解_有手势' }]
      },
      content: '我们会按照时间顺序，记录病害发现、派单到修复的整个流程，实现对病害全生命周期的跟踪管理。',
      duration: 9000,
      speechBubbleStyle: {
        right: '-780px'
      },
      highlightBorderStyle: {
        top: '512px',
        left: '2065px',
        transform: 'translate(0, 0)',
        width: '370px',
        height: '1050px',
        display: 'block'
      },
      onStart: () => {
        playAudio.病害点右侧流程()
      }
    },
    {
      position: { top: '1000px', left: '2550px' },
      animationSequence: {
        id: 'step13',
        name: '关闭病害详情',
        steps: [{ imageKey: '3_1左屏左下角_侧身_讲解' }]
      },
      content: '',
      duration: 1000,
      highlightBorderStyle: {
        display: 'none'
      },
      onStart: () => {
        callMethod(lib.busEnum.关闭病害详情)
      }
    },
    {
      position: { top: '1650px', left: '2750px' },
      animationSequence: {
        id: 'step14',
        name: '病害跟踪',
        steps: [{ imageKey: '3_1左屏左下角_侧身_讲解' }]
      },
      content: '若存在高风险病害，我们以清单形式持续跟踪预警。',
      duration: 6000,
      speechBubbleStyle: {
        left: '-780px'
      },
      highlightBorderStyle: {
        top: '1420px',
        left: '2960px',
        width: '880px',
        height: '740px',
        display: 'block'
      },
      onStart: () => {
        playAudio.病害详情页关闭()
      }
    },
    {
      position: { top: '1650px', left: '2750px' },
      animationSequence: {
        id: 'step15',
        name: '病害屏结束语',
        steps: [{ imageKey: '2_2中屏右下角_正面_讲解_无手势' }]
      },
      content: '以上是"智城云巡"模块的整体介绍，谢谢聆听小智的讲解！',
      duration: 6000,
      speechBubbleStyle: {
        left: '-780px'
      },
      highlightBorderStyle: { display: 'none' },
      onStart: () => {
        playAudio.结束语()
      }
    },
    {
      position: { top: '1650px', left: '2750px' },
      animationSequence: {
        id: 'step16',
        name: '病害屏退出',
        steps: [{ imageKey: '4_2_2消失出' }]
      },
      duration: 500,
      onStart: () => {
        // 退出动画播放完成后，隐藏小智并回到初始位置
        callMethod(lib.busEnum.隐藏机器人)
      }
    }
  ]

// 根据 stepsTypeRef 选择要使用的动画序列
const selectedSteps = computed(() => {
  // return steps.slice(steps.findIndex((step) => step.animationSequence.name === '5演讲3'))

  // if (stepsTypeRef.value === 'step1') {
  //   return steps.slice(steps.findIndex((step) => step.animationSequence.name === '开场白'))
  // }
  return steps
  // switch (stepsTypeRef.value) {
  //   case 'steps2':
  //     return steps2
  //   case 'steps_emergency':
  //     return steps_emergency
  //   case 'steps_business':
  //     return steps_business
  //   case 'steps':
  //   default:
  //     return steps
  // }
})

// 动画控制器hook - 使用选定的steps数组
  const useAnimationController = () => {
    const currentStepIndex = ref(0)
    const isPlaying = ref(false)
    const isPaused = ref(false)
    const timer = ref<ReturnType<typeof setTimeout> | null>(null)
  const currentStepAbortController = ref<AbortController | null>(null)
  // 用于存储步骤间传递的数据
  const stepData = ref<any>(null)

  // 可取消的 sleep 函数
  const cancellableSleep = (ms: number, signal?: AbortSignal) => {
    return new Promise<void>((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        resolve()
      }, ms)

      if (signal) {
        signal.addEventListener('abort', () => {
          clearTimeout(timeoutId)
          reject(new Error('Sleep cancelled'))
        })
      }
    })
  }

    // 执行当前步骤
    const executeStep = (stepIndex: number) => {
    if (stepIndex >= selectedSteps.value.length) {
        // 所有步骤执行完毕
        stop()
        return
      }

    // 清理之前的定时器和取消控制器
      if (timer.value) {
        clearTimeout(timer.value)
        timer.value = null
      }

    // 取消之前步骤的异步操作
    if (currentStepAbortController.value) {
      currentStepAbortController.value.abort()
    }

    // 创建新的取消控制器
    currentStepAbortController.value = new AbortController()

    const step = selectedSteps.value[stepIndex]
      console.log(`执行步骤 ${stepIndex + 1}: ${step.animationSequence.name}`)

    // 设置机器人位置、内容和高亮边框
    if (step.position) {
      robotPosition.value = step.position
    }
    content.value = step.content
    typewriterInterval.value = (step as any).typewriterInterval || 170

    highlightBorderStyle.value = { ...highlightBorderStyle.value, ...step.highlightBorderStyle }

    // 先确保默认的字幕气泡样式
    ensureDefaultSpeechBubbleStyle()

    // 设置字幕气泡样式 - 支持部分属性覆盖
    if (step.speechBubbleStyle) {
      // 如果只传了left，则清除right；如果只传了right，则清除left
      if ((step.speechBubbleStyle as any).left !== undefined) {
        speechBubbleStyle.value = {
          ...speechBubbleStyle.value,
          ...step.speechBubbleStyle,
          right: 'auto' // 清除right属性
        }
      } else if ((step.speechBubbleStyle as any).right !== undefined) {
        speechBubbleStyle.value = {
          ...speechBubbleStyle.value,
          ...step.speechBubbleStyle,
          left: 'auto' // 清除left属性
        }
      } else {
        speechBubbleStyle.value = { ...speechBubbleStyle.value, ...step.speechBubbleStyle }
      }
    }

    // 执行动画序列
    if (step.animationSequence) {
      animationPlayer.playSequence(step.animationSequence as AnimationSequence, robotContainer.value)
    }

    // 创建控制对象，包含所有可用的控制方法
    const controls = {
      nextStep: (data?: any) => nextStep(data), // 支持传递数据的 nextStep
      prevStep,
      goToStep,
      play,
      pause,
      resume,
      stop,
      currentStepIndex: currentStepIndex.value,
      isPlaying: isPlaying.value,
      isPaused: isPaused.value,
      totalSteps: selectedSteps.value.length,
      // 添加可取消的 sleep 方法
      sleep: (ms: number) => cancellableSleep(ms, currentStepAbortController.value?.signal)
    }

      // 执行 onStart 方法（如果配置了的话）
      if (step.onStart && typeof step.onStart === 'function') {
        try {
        // 将传递的数据作为第二个参数传给 onStart
        const result = step.onStart(controls, stepData.value)

        // 如果 onStart 返回 Promise，等待完成
        if (result instanceof Promise) {
          result.catch((error) => {
            if (error.message !== 'Sleep cancelled') {
              console.error(`执行步骤 ${stepIndex + 1} 的 onStart 方法时出错:`, error)
            }
          })
        }
        } catch (error) {
          console.error(`执行步骤 ${stepIndex + 1} 的 onStart 方法时出错:`, error)
        }
      }

    // 检查是否为最后一步
    const isLastStep = stepIndex === selectedSteps.value.length - 1

    // 如果是最后一步，3秒后将isPlaying设置为false
    if (isLastStep) {
      setTimeout(() => {
        isPlaying.value = false
        console.log('最后一步执行完成，3秒后将isPlaying设置为false')
      }, 3000)
    }

    // 只有当设置了 duration 且大于 0 时才自动执行下一步
      if (step.duration && step.duration > 0) {
        const timeout = setTimeout(() => {
          if (!isPaused.value) {
            nextStep()
          }
        }, step.duration)
        timer.value = timeout
      }
    }

    // 开始播放
    const play = () => {
    if (currentStepIndex.value >= selectedSteps.value.length) {
        // 如果已经播放完毕，重新开始
        currentStepIndex.value = 0
      }
      isPlaying.value = true
      isPaused.value = false
      executeStep(currentStepIndex.value)
    }

    // 暂停播放
    const pause = () => {
      isPaused.value = true
      // 暂停当前播放的音频
      audioControl.pause()
      if (timer.value) {
        clearTimeout(timer.value)
        timer.value = null
      }
    }

    // 继续播放
    const resume = () => {
      isPaused.value = false
      // 继续播放之前暂停的音频
      audioControl.resume()
    if (currentStepIndex.value < selectedSteps.value.length) {
        executeStep(currentStepIndex.value)
      }
    }

    // 停止播放
    const stop = () => {
      isPlaying.value = false
      isPaused.value = false
      currentStepIndex.value = 0
      // 停止所有音频
      audioControl.stopAll()
      if (timer.value) {
        clearTimeout(timer.value)
        timer.value = null
      }
    // 取消当前步骤的异步操作
    if (currentStepAbortController.value) {
      currentStepAbortController.value.abort()
      currentStepAbortController.value = null
    }
    }

    // 下一步
  const nextStep = (data?: any) => {
    if (currentStepIndex.value < selectedSteps.value.length - 1) {
      // 存储传递的数据
      stepData.value = data
        currentStepIndex.value++
        executeStep(currentStepIndex.value)
      } else {
        stop()
      }
    }

    // 上一步
    const prevStep = () => {
      if (currentStepIndex.value > 0) {
        currentStepIndex.value--
        executeStep(currentStepIndex.value)
      }
    }

    // 跳转到指定步骤
    const goToStep = (stepIndex: number) => {
    if (stepIndex >= 0 && stepIndex < selectedSteps.value.length) {
        currentStepIndex.value = stepIndex
        executeStep(stepIndex)
      }
    }

    // 键盘事件处理函数
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        // case 'ArrowUp':
        //   event.preventDefault()
        //   if (!isPlaying.value) {
        //     play()
        //   } else if (isPaused.value) {
        //     resume()
        //   }
        //   break
        case 'ArrowDown':
          // event.preventDefault()
          // if (isPlaying.value && !isPaused.value) {
          //   pause()
          // }
          stop()
          break
        case 'ArrowRight':
          event.preventDefault()
          if (isPlaying.value) {
            nextStep()
          }
          break
        case 'ArrowLeft':
          event.preventDefault()
          if (isPlaying.value) {
            prevStep()
          }
          break
      }
    }

    // 添加键盘事件监听器
    onMounted(() => {
      window.addEventListener('keydown', handleKeyDown)
    })

    // 清理键盘事件监听器
    onUnmounted(() => {
      window.removeEventListener('keydown', handleKeyDown)
      if (timer.value) {
        clearTimeout(timer.value)
      }
    })

    return {
      currentStepIndex,
      isPlaying,
      isPaused,
    currentStep: computed(() => selectedSteps.value[currentStepIndex.value]),
    totalSteps: computed(() => selectedSteps.value.length),
      play,
      pause,
      resume,
      stop,
      nextStep,
      prevStep,
      goToStep
    }
  }

  const { nextStep } = useAnimationController()

  return {
    steps,
  selectedSteps,
  stepsTypeRef, // 导出 stepsTypeRef，让外部可以控制
    useAnimationController
  }
}

