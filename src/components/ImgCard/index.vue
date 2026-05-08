<template>
  <div class="img-card-com">
    <el-image v-for="(item, index) in picList" :key="index" :src="item.url" :preview-teleported="true" :preview-src-list="picList.map((item) => item.url)" />
  </div>
</template>

<script setup>
  import { onMounted, ref, watch } from 'vue'

  import lib from '@/utils/lib'
  import { ElImage } from 'element-plus'
  const { storeDictionary } = lib.store()
  const props = defineProps({
    docId: {
      type: [Number, String],
      default: null
    },
    width: {
      type: String,
      default: ''
    },
    height: {
      type: String,
      default: ''
    }
  })
  const myDocids = ref([])

  const picList = ref([])
  const getImageUrl = () => {
    myDocids.value.forEach((item) => {
      lib.api.commonApi.getPicture({ docId: item }).then((res) => {
        if (res.success) {
          const arr = [
            ...picList.value,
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
    })
  }
  watch(
    () => props.docId,
    (value) => {
      if (value) {
        myDocids.value = (props.docId + '').split(',')
        // picList.value = []
        getImageUrl()
      }
    },
    {
      immediate: true
    }
  )
  onMounted(() => {
    // getImageUrl()
    // myDocids.value = (props.docId + '').split(',')
    // // picList.value = []
    // getImageUrl()
  })
</script>

<style scoped lang="scss">
  .img-card-com {
    display: inline-block;
    width: v-bind(width);
    height: v-bind(height);
    .el-image {
      width: 100%;
      height: 100%;
    }
  }
</style>
