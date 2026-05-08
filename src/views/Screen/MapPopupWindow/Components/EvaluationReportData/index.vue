<template>
  <div class="evaluation-report-data">
    <PopTitle @handle-close="handleClose">评价报告数据</PopTitle>
    <div class="image-box" @wheel="handleWheel">
      <el-carousel ref="carouselRef" height="1170px" indicator-position="none" autoplay pause-on-hover direction="vertical" mt-30>
        <el-carousel-item v-for="(image, index) in imageList" :key="index">
          <img class="image" width="827" height="1170" :src="image" @click="handleImage(index)" alt="评价报告图片" cursor-pointer />
        </el-carousel-item>
      </el-carousel>
    </div>
  </div>
</template>

<script setup lang="ts">
  import PopTitle from '../Components/popTitle/index.vue'

  import { getIconData } from '@/utils/index'
  import lib from '@/utils/lib'
  import { ElCarousel, ElCarouselItem } from 'element-plus'

  const projectId = lib.store().screen.projectId

  // 注入 handleClose 函数
  const handleClose: any = inject('handleClose')

  // 从导入的资源初始化图片列表
  const { storeDictionary } = lib.store()

  const getImages = (iconModules) => {
    const iconData = {}
    const keys = Object.keys(iconModules)

    const dir = [105, 106].includes(projectId) ? projectId.toString() : 'default'
    for (const key of keys) {
      const iconName = key
        .split('/')
        .pop()
        .replace(/\.\w+$/, '')
      if (key.includes(`/${dir}/`)) {
        iconData[iconName] = iconModules[key].default
      }
    }
    return iconData
  }

  // 动态导入指定目录的图片
  const iconModules = import.meta.glob('@/assets/EvaluationReportData/**/*.*', { eager: true })
  const iconMap = getImages(iconModules)

  // 将 iconMap 的值转换为数组
  const imageList = ref([])
  imageList.value = Object.values(iconMap)

  // 处理图片点击，查看大图
  const handleImage = (index: number) => {
    storeDictionary.DIALOG_IMG(imageList.value, index)
  }

  // 轮播图的引用
  const carouselRef = ref()

  // 轮播图的上一页和下一页方法
  const prev = () => carouselRef.value.prev()
  const next = () => carouselRef.value.next()

  // 处理滚轮事件以导航轮播图的函数
  const handleWheel = (e: WheelEvent) => {
    e.preventDefault() // 阻止默认滚动
    e.deltaY > 0 ? next() : prev()
  }
</script>

<style scoped lang="scss">
  .evaluation-report-data {
    width: 927px;
    height: 1370px;
    background: url('@/assets/MapPopupWindow/DiseaseDetailsBg.png');
    background-size: 100% 100%;
    .image-box {
      padding: 0 50px;
    }
  }
</style>
