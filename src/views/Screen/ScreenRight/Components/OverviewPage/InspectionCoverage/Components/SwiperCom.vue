<!--
 * @Author: wangjialing wangjialing@suitbim.com
 * @Date: 2024-08-23 21:54:22
 * @LastEditors: wangjialing wangjialing@suitbim.com
 * @LastEditTime: 2024-09-25 14:33:50
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\ScreenRight\Components\OverviewPage\InspectionCoverage\Components\SwiperCom.vue
 * @Description:
 *
-->
<template>
  <div class="swiper-com">
    <div :class="`swiper ${className}`">
      <div class="swiper-wrapper">
        <slot></slot>
      </div>
      <div :class="`swiper-pagination ${props.paginationName}`"></div>
    </div>
  </div>
</template>
<script setup lang="tsx">
  import Swiper from 'swiper'
  const mySwiper = ref(null)
  interface SwiperComProps {
    swiperOptions?: any
    className: string
    paginationName: string
  }
  const props = withDefaults(defineProps<SwiperComProps>(), {
    swiperOptions: {},
    className: 'swiper',
    paginationName: 'swiper-pagination'
  })
  const swiperInit = () => {
    mySwiper.value = new Swiper(
      `.${props.className}`,
      Object.assign(
        {
          preventInteractionOnTap: false,
          touchStartPreventDefault: false,
          touchMoveStopPropagation: true,
          noSwiping: true,
          noSwipingClass: 'swiper-no-swiping',

          slidesPerView: 1,
          spaceBetween: 0,
          loop: false, // 循环模式选项
          autoplay: false,
          // 分页器
          pagination: {
            el: `.${props.paginationName}`,
            clickable: true
          }
        },
        props.swiperOptions
      )
    )
  }
  onMounted(() => {
    swiperInit()
  })
</script>
<style lang="scss">
  .swiper-pagination {
    .swiper-pagination-bullet {
      width: 19px;
      height: 19px;
      background: #1183e8;
      border-radius: 50%;
    }
  }
</style>
<style scoped lang="scss">
  .swiper-com {
    .swiper {
      position: relative;
      height: 450px;
      margin-top: 0.625rem;
      overflow: hidden;
      .swiper-wrapper {
        white-space: nowrap;
        .swiper-slide {
          display: inline-block;
          height: 100%;
          padding-left: 55px;
          margin: auto;
          text-align: center;
          text-align: left;
          white-space: nowrap;
          border: 1px solid red;
        }
      }
    }
  }
</style>
