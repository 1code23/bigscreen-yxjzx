<template>
  <div class="Screen" id="Screen">
    <Index />
  </div>
</template>

<script setup>
  import Index from '@/views/Screen/ScreenRight/index.vue'

  import lib from '@/utils/lib.ts'
</script>
<style lang="scss" scoped>
  .Screen {
    position: relative;
    width: 1920px;
    overflow: hidden;
    background: #00223a;
  }
</style>
