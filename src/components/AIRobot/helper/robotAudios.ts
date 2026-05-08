import 串场词 from '@/assets/aiRobot/audio/串场词.wav'
import 介绍词1 from '@/assets/aiRobot/audio/介绍词1.wav'
import 介绍词2 from '@/assets/aiRobot/audio/介绍词2.wav'
import 介绍词3 from '@/assets/aiRobot/audio/介绍词3.wav'
import 基地1 from '@/assets/aiRobot/audio/基地1.wav'
import 基地2 from '@/assets/aiRobot/audio/基地2.wav'
import 好的 from '@/assets/aiRobot/audio/好的.wav'
import 我在 from '@/assets/aiRobot/audio/我在.wav'
import 设施介绍1 from '@/assets/aiRobot/audio/设施介绍1.wav'
import 设施介绍2 from '@/assets/aiRobot/audio/设施介绍2.wav'
import 设施介绍3 from '@/assets/aiRobot/audio/设施介绍3.wav'
import 设施介绍4 from '@/assets/aiRobot/audio/设施介绍4.wav'
import 设施介绍5 from '@/assets/aiRobot/audio/设施介绍5.wav'
import 设施介绍6 from '@/assets/aiRobot/audio/设施介绍6.wav'
import 路网1 from '@/assets/aiRobot/audio/路网1.wav'
import 车辆1 from '@/assets/aiRobot/audio/车辆1.wav'
import 车辆2 from '@/assets/aiRobot/audio/车辆2.wav'
import 病害屏开场白 from '@/assets/aiRobot/audio/病害屏开场白.wav'
import 病害屏左侧面板 from '@/assets/aiRobot/audio/病害屏左侧面板.wav'
import 病害类型统计 from '@/assets/aiRobot/audio/病害类型统计.wav'
import 病害空间分布 from '@/assets/aiRobot/audio/病害空间分布.wav'
import 病害修复统计 from '@/assets/aiRobot/audio/病害修复统计.wav'
import 病害修复跟踪 from '@/assets/aiRobot/audio/病害修复跟踪.wav'
import 病害点 from '@/assets/aiRobot/audio/病害点.wav'
import 病害点右侧流程 from '@/assets/aiRobot/audio/病害点右侧流程.wav'
import 病害详情页关闭 from '@/assets/aiRobot/audio/病害详情页关闭.wav'
import 结束语 from '@/assets/aiRobot/audio/结束语.wav'

export const robotAudios = {
  串场词,
  介绍词1,
  介绍词2,
  介绍词3,
  基地1,
  基地2,
  设施介绍1,
  设施介绍2,
  设施介绍3,
  设施介绍4,
  设施介绍5,
  设施介绍6,
  路网1,
  车辆1,
  车辆2,
  我在,
  好的,
  病害屏开场白,
  病害屏左侧面板,
  病害类型统计,
  病害空间分布,
  病害修复统计,
  病害修复跟踪,
  病害点,
  病害点右侧流程,
  病害详情页关闭,
  结束语
}

// 音频播放器类
class AudioPlayer {
  private audio: HTMLAudioElement | null = null
  private currentAudioSrc: string = ''

  /**
   * 播放音频
   * @param audioSrc 音频源
   * @param options 播放选项
   */
  play(
    audioSrc: string,
    options: {
      volume?: number
      loop?: boolean
      onEnded?: () => void
      onError?: (error: any) => void
      stopOthers?: boolean
    } = {}
  ) {
    // 默认停止其他音频（除非明确设置为 false）
    const shouldStopOthers = options.stopOthers !== false

    if (shouldStopOthers) {
      // 停止当前正在播放的音频
      this.stop()
    } else {
      // 如果正在播放相同音频，先停止
      if (this.currentAudioSrc === audioSrc && this.audio) {
        this.stop()
      }
    }

    // 创建新的音频元素
    this.audio = new Audio(audioSrc)
    this.currentAudioSrc = audioSrc

    // 设置播放选项
    if (options.volume !== undefined) {
      this.audio.volume = Math.max(0, Math.min(1, options.volume))
    }

    if (options.loop) {
      this.audio.loop = true
    }

    // 设置事件监听器
    if (options.onEnded) {
      this.audio.addEventListener('ended', options.onEnded)
    }

    if (options.onError) {
      this.audio.addEventListener('error', options.onError)
    }

    // 播放音频
    this.audio.play().catch((error) => {
      console.error('音频播放失败:', error)
      if (options.onError) {
        options.onError(error)
      }
    })
  }

  /**
   * 暂停音频
   */
  pause() {
    if (this.audio && !this.audio.paused) {
      this.audio.pause()
    }
  }

  /**
   * 恢复播放
   */
  resume() {
    if (this.audio && this.audio.paused) {
      this.audio.play().catch((error) => {
        console.error('音频恢复播放失败:', error)
      })
    }
  }

  /**
   * 停止音频
   */
  stop() {
    if (this.audio) {
      this.audio.pause()
      this.audio.currentTime = 0
      this.audio = null
      this.currentAudioSrc = ''
    }
  }

  /**
   * 设置音量
   * @param volume 音量值 (0-1)
   */
  setVolume(volume: number) {
    if (this.audio) {
      this.audio.volume = Math.max(0, Math.min(1, volume))
    }
  }

  /**
   * 获取当前音量
   */
  getVolume(): number {
    return this.audio ? this.audio.volume : 0
  }

  /**
   * 获取播放状态
   */
  isPlaying(): boolean {
    return this.audio ? !this.audio.paused : false
  }

  /**
   * 获取当前播放时间
   */
  getCurrentTime(): number {
    return this.audio ? this.audio.currentTime : 0
  }

  /**
   * 获取音频总时长
   */
  getDuration(): number {
    return this.audio ? this.audio.duration : 0
  }

  /**
   * 跳转到指定时间
   * @param time 时间（秒）
   */
  seekTo(time: number) {
    if (this.audio) {
      this.audio.currentTime = Math.max(0, Math.min(time, this.audio.duration))
    }
  }
}

// 创建全局音频播放器实例
export const audioPlayer = new AudioPlayer()

// 便捷的播放方法
export const playAudio = {
  /**
   * 播放串场词
   */
  串场词: (options?: any) => audioPlayer.play(串场词, options),

  /**
   * 播放介绍词1
   */
  介绍词1: (options?: any) => audioPlayer.play(介绍词1, options),

  /**
   * 播放介绍词2
   */
  介绍词2: (options?: any) => audioPlayer.play(介绍词2, options),

  /**
   * 播放介绍词3
   */
  介绍词3: (options?: any) => audioPlayer.play(介绍词3, options),

  /**
   * 播放基地1
   */
  基地1: (options?: any) => audioPlayer.play(基地1, options),

  /**
   * 播放基地2
   */
  基地2: (options?: any) => audioPlayer.play(基地2, options),

  /**
   * 播放设施介绍1
   */
  设施介绍1: (options?: any) => audioPlayer.play(设施介绍1, options),

  /**
   * 播放设施介绍2
   */
  设施介绍2: (options?: any) => audioPlayer.play(设施介绍2, options),

  /**
   * 播放设施介绍3
   */
  设施介绍3: (options?: any) => audioPlayer.play(设施介绍3, options),

  /**
   * 播放设施介绍4
   */
  设施介绍4: (options?: any) => audioPlayer.play(设施介绍4, options),

  /**
   * 播放设施介绍5
   */
  设施介绍5: (options?: any) => audioPlayer.play(设施介绍5, options),

  /**
   * 播放设施介绍6
   */
  设施介绍6: (options?: any) => audioPlayer.play(设施介绍6, options),

  /**
   * 播放路网1
   */
  路网1: (options?: any) => audioPlayer.play(路网1, options),

  /**
   * 播放车辆1
   */
  车辆1: (options?: any) => audioPlayer.play(车辆1, options),

  /**
   * 播放车辆2
   */
  车辆2: (options?: any) => audioPlayer.play(车辆2, options),

  /**
   * 播放我在
   */
  我在: (options?: any) => audioPlayer.play(我在, options),

  /**
   * 播放好的
   */
  好的: (options?: any) => audioPlayer.play(好的, options),

  /**
   * 播放病害屏开场白
   */
  病害屏开场白: (options?: any) => audioPlayer.play(病害屏开场白, options),

  /**
   * 播放病害屏左侧面板
   */
  病害屏左侧面板: (options?: any) => audioPlayer.play(病害屏左侧面板, options),

  /**
   * 播放病害类型统计
   */
  病害类型统计: (options?: any) => audioPlayer.play(病害类型统计, options),

  /**
   * 播放病害空间分布
   */
  病害空间分布: (options?: any) => audioPlayer.play(病害空间分布, options),

  /**
   * 播放病害修复统计
   */
  病害修复统计: (options?: any) => audioPlayer.play(病害修复统计, options),

  /**
   * 播放病害修复跟踪
   */
  病害修复跟踪: (options?: any) => audioPlayer.play(病害修复跟踪, options),

  /**
   * 播放病害点
   */
  病害点: (options?: any) => audioPlayer.play(病害点, options),

  /**
   * 播放病害点右侧流程
   */
  病害点右侧流程: (options?: any) => audioPlayer.play(病害点右侧流程, options),

  /**
   * 播放病害详情页关闭
   */
  病害详情页关闭: (options?: any) => audioPlayer.play(病害详情页关闭, options),

  /**
   * 播放结束语
   */
  结束语: (options?: any) => audioPlayer.play(结束语, options)
}

// 导出音频控制方法
export const audioControl = {
  pause: () => audioPlayer.pause(),
  resume: () => audioPlayer.resume(),
  stop: () => audioPlayer.stop(),
  setVolume: (volume: number) => audioPlayer.setVolume(volume),
  getVolume: () => audioPlayer.getVolume(),
  isPlaying: () => audioPlayer.isPlaying(),
  getCurrentTime: () => audioPlayer.getCurrentTime(),
  getDuration: () => audioPlayer.getDuration(),
  seekTo: (time: number) => audioPlayer.seekTo(time),
  // 停止所有音频
  stopAll: () => audioPlayer.stop()
}

// 便捷的停止所有音频方法
export const stopAllAudios = () => audioPlayer.stop()
