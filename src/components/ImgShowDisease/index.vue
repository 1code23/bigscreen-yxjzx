<!-- 图片展示 -->
<template>
  <div class="img-show-com">
    <!-- <div class="swiper-slide" v-for="(item, index) in picList" :key="index">
        <el-image class="item" :src="item.url" @click="handleClickImg(item)"></el-image>
      </div> -->

    <el-carousel trigger="click" :height="imgHeight">
      <el-carousel-item v-for="(item, index) in picList" :key="index">
        <el-image class="item" :src="item.url" @click="handleClickImg(item)"></el-image>
      </el-carousel-item>
    </el-carousel>
    <!-- 大图 -->
    <teleport to="body">
      <div class="big-img-show" v-if="innerVisible" @click="handleClose">
        <span class="close" @click="handleClose">
          <!-- <el-icon><CloseBold /></el-icon> -->
          <svg t="1724122255507" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4505" width="48" height="48">
            <path d="M206.528 138.88l678.848 678.848-67.904 67.84L138.624 206.784z" fill="#333333" p-id="4506"></path>
            <path d="M885.12 206.528L206.272 885.376l-67.84-67.904L817.216 138.624z" fill="#333333" p-id="4507"></path>
          </svg>
        </span>
        <div class="con" @click.stop>
          <el-image :src="showItem.url"></el-image>
          <div class="rect" v-show="rect"></div>
        </div>
      </div>
    </teleport>
  </div>
</template>

<script setup lang="tsx">
  import lib from '@/utils/lib'
  import { ElCarousel, ElCarouselItem } from 'element-plus'
  import { ElImage } from 'element-plus'
  const { storeDictionary } = lib.store()
  interface ImgShowComProps {
    docId: string | number
    rect?: string
    imgWidth: string
    imgHeight: string
    // width?: string
    // height?: string,
  }
  const props = withDefaults(defineProps<ImgShowComProps>(), {
    docId: null,
    rect: null,
    imgWidth: '100%',
    imgHeight: '150px'
    // width: null,
    // height: null
  })
  const myDocids = ref([])
  const picList = ref([])
  const rectArr = ref(props.rect?.split(','))
  const left = rectArr.value?.[0] + 'px' || 0
  const top = rectArr.value?.[1] + 'px' || 0
  const width = rectArr.value?.[2] + 'px' || 0
  const height = rectArr.value?.[3] + 'px' || 0
  // 根据id获取图片
  const getImageUrl = () => {
    lib.api.commonApi
      .attachList({
        docIdList: myDocids.value
      })
      .then((res: any) => {
        if (res.success) {
          let arr = [
            // ...picList.value,
            ...res.result.map((item) => {
              item.isImage = item.contentType === 'image/jpeg' || item.contentType === 'image/png'
              const type = item.isImage ? 'img/' : 'doc/'
              item.url = `${storeDictionary.fileUrl}${type}${item.fileName}`
              item.name = item.originalFileName
              return item
            })
          ]
          picList.value = arr
        }
      })
  }
  watch(
    () => props.docId,
    (value) => {
      if (value) {
        myDocids.value = (props.docId + '').split(',')
        picList.value = []
        getImageUrl()
      } else {
        myDocids.value = []
        picList.value = []
      }
    },
    {
      immediate: true
    }
  )
  const innerVisible = ref(false)
  // 图片点击
  const showItem = ref(null)
  const handleClickImg = (item: any) => {
    showItem.value = item
    innerVisible.value = true
  }
  const handleClose = () => {
    innerVisible.value = false
  }
</script>

<style scoped lang="scss">
  .big-img-show {
    position: absolute;
    inset: 0;
    z-index: 999;

    // height: 100%;
    width: $screen-width;
    height: $screen-height;
    text-align: center;
    background: rgb(0 0 0 / 50%);
    .close {
      position: absolute;
      top: 20px;
      right: 20px;
      z-index: 999;
      width: 80px;
      height: 80px;
      line-height: 80px;
      text-align: center;
      cursor: pointer;
      background: rgb(102 102 102 / 90%);
      border: 2px solid #666666;
      border-radius: 50%;
      svg {
        margin-top: 15px;
      }
    }
    .con {
      position: relative;
      display: inline-block;
      width: 1920px;
      height: 1080px;
      margin-top: 15%;
      .el-image {
        width: 1920px;
        height: 1080px;
      }
      .rect {
        position: absolute;
        top: v-bind(top);
        left: v-bind(left);
        width: v-bind(width);
        height: v-bind(height);
        border: 4px solid red;
      }
    }
  }
  .img-show-com {
    // display: flex;
    // overflow-x: auto;
    // scroll-snap-type: x mandatory;
    // -webkit-overflow-scrolling: touch;
    // .item {
    //   flex-shrink: 0;
    //   scroll-snap-align: start;
    //   margin-right: 5px;
    // }
    :deep(.el-carousel) {
      .el-carousel__container {
        .el-carousel__arrow {
          background: #444444;
        }
      }
    }
  }
</style>
