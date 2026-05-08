<template>
  <!-- 表格 -->
  <div class="table-con-container">
    <div class="table-title" ref="tableTitle">
      <span v-show="isShowIndex" style="width: 100px">{{ oneColumnName }}</span>
      <span v-for="(item, index) in tableHeader" :key="index" :style="item.width ? { width: item.width } : 'flex:1'">
        {{ item.label }}
      </span>
    </div>
    <el-scrollbar :style="`height:${height}`" v-load="handleScroll" v-if="tableData.length">
      <div class="table-body">
        <div
          class="body-row"
          :class="`${activeIndex == index + 1 ? 'active' : ''}`"
          v-for="(item, index) in tableData"
          :key="index"
          @click="isActiveRow ? handleClick(item, index) : ''">
          <span class="body-col" v-show="isShowIndex" :style="`width:${indexWidth}px`">{{ index + 1 }}</span>
          <span class="body-col" v-for="(itemCon, indexCon) in tableHeader" :key="indexCon" :style="`width:${itemCon.width ? itemCon.width : 'auto'}`">
            <el-tooltip popper-class="table-con-pop" v-if="itemCon.render && !itemCon.noTooltip" class="box-item" effect="dark" placement="top">
              <span v-if="itemCon.render">
                <ex-slot :render="itemCon.render" :row="item" :index="index" :column="itemCon" />
              </span>
              <template #content>
                <ex-slot :render="itemCon.render" :row="item" :index="index" :column="itemCon" />
              </template>
            </el-tooltip>
            <div v-else-if="itemCon.render">
              <ex-slot :render="itemCon.render" :row="item" :index="index" :column="itemCon" />
            </div>
            <el-tooltip
              popper-class="table-con-pop"
              v-else-if="!itemCon.tooltip"
              class="box-item"
              effect="dark"
              :content="item[itemCon.prop] + ''"
              placement="top">
              <span>
                {{ item[itemCon.prop] || '-' }}
              </span>
            </el-tooltip>
            <div v-else>
              {{ item[itemCon.prop] || '-' }}
            </div>
          </span>
        </div>
        <slot></slot>
      </div>
    </el-scrollbar>
    <div class="no-data" :style="`height:${height}`" v-else>暂无数据</div>
  </div>
</template>

<script setup>
  import { h, nextTick, onMounted, reactive, ref } from 'vue'

  import { ElScrollbar, ElTooltip } from 'element-plus'
  const props = defineProps({
    maxNumber: {
      type: Number,
      default: 1
    },
    tableHeader: {
      type: Array,
      default: () => []
    },
    tableData: {
      type: Array,
      default: () => []
    },
    height: {
      type: String,
      default: '432px'
    },
    isActiveRow: {
      // 是否可以选择
      type: Boolean,
      default: false
    },
    isShowIndex: false,
    oneColumnName: {
      type: String,
      default: '序号'
    },
    marginbottom: {
      type: String,
      default: '8px'
    },
    rowMinHeight: {
      type: String,
      default: '72px'
    }
  })
  const exSlot = (props, context) => {
    const params = {
      row: props.row,
      index: props.index
    }
    if (props.column) params.column = props.column
    return props.render(h, params)
  }
  exSlot.props = {
    row: Object,
    render: Function,
    index: Number,
    numIndex: [Number, String],
    column: {
      type: Object,
      default: null
    }
  }

  const vLoad = {
    mounted: (el, binding, vnode) => {
      const selectWrap = el.querySelector('.el-scrollbar__wrap')
      let timer
      selectWrap.addEventListener(
        'scroll',
        function () {
          const sign = 1
          const scrollDistance = this.scrollHeight - this.scrollTop - this.clientHeight
          if (scrollDistance <= sign) {
            if (timer) {
              clearTimeout(timer)
            }
            timer = setTimeout(function () {
              timer = undefined
              binding.value()
            }, 500)
          }
        },
        true
      )
    }
  }
  const indexWidth = ref(null)
  const emits = defineEmits(['handleClickRow', 'handleLoadMore'])
  const state = reactive({
    indexActive: null // 选中的选项
  })
  const tableTitle = ref(null)
  const activeIndex = defineModel('activeIndex')
  // methods

  const handleClick = (item, index) => {
    if (state.indexActive != index + 1) {
      state.indexActive = index + 1
    } else {
      state.indexActive = null
    }
    activeIndex.value = null
    nextTick(() => {
      activeIndex.value = state.indexActive
    })

    emits('handleClickRow', { row: item, index, isSelect: !!state.indexActive })
  }
  const handleScroll = () => {
    emits('handleLoadMore')
  }
  // mounted
  onMounted(() => {
    nextTick(() => {
      const newArr = [].slice.call(tableTitle.value.childNodes)
      indexWidth.value = newArr[0].getBoundingClientRect().width
      const newArrSlice = newArr.slice(2, newArr.length - 1)
      const newArrSliceWidth = newArrSlice.map((item) => item.getBoundingClientRect().width)
      props.tableHeader.map((item, index) => {
        item.width = newArrSliceWidth[index] + 'px'
      })
    })
  })
  defineExpose({
    state
  })
</script>
<style lang="scss">
  .table-con-pop {
    padding: 20px;
    font-size: 24px;
    line-height: 30px;
  }
</style>
<style lang="scss" scoped>
  .table-con-container {
    width: 100%;
    padding: 4px 3px;
    font-family: Alibaba-PuHuiTi;
    font-weight: normal;

    // background: #012740;
    // border: 1px solid #014f75;
    .table-title {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      min-height: 72px;
      margin-bottom: 8px;
      font-family: 'Alibaba PuHuiTi';
      font-size: 32px;
      font-style: normal;
      font-weight: 500;

      // line-height: 72px;
      color: #aad4ff;
      text-align: center;
      text-transform: none;
      background: url('@/assets/images/tableTop.png') no-repeat center;
      background-size: 100% 100%;
      border-radius: 0;
      span {
        text-align: center;
        white-space: wrap;
        &:last-child {
          margin-right: 0;
        }
      }
    }
    .table-body {
      .body-row {
        display: flex;
        justify-content: space-between;
        min-height: v-bind('rowMinHeight');
        margin-bottom: v-bind(marginbottom);

        // margin-top: 2px;
        // line-height: 75px;
        // line-height: 100%;
        cursor: pointer;

        // 奇数行
        &:nth-child(odd) {
          // background: linear-gradient(90deg, #06244d3a 0%, #019ffa3a 50%, #06244d3a 100%);
          background: linear-gradient(90deg, rgb(12 36 50 / 47%) 0%, #00588e 50%, rgb(12 36 50 / 72%) 100%);
          border-radius: 10px;
          box-shadow: 0 3px 6px 1px rgb(0 0 0 / 16%);
        }

        // 偶数行
        &:nth-child(even) {
          // background: linear-gradient(90deg, #02142e3a 0%, #036aa63a 50%, #02142e3a 100%);
          // border-radius: 0;
          background: linear-gradient(90deg, rgb(12 36 50 / 47%) 0%, #00335a 50%, rgb(12 36 50 / 72%) 100%);
          border-radius: 10px;
          box-shadow: 0 3px 6px 1px rgb(0 0 0 / 16%);
        }
        &.active {
          background: #005e95;
        }
        .body-col {
          padding: 16px 2px;
          margin: auto;
          overflow: hidden;

          // font-family: 'Alibaba PuHuiTi';
          font-family: 'Source Han Sans CN', 'Source Han Sans CN';
          font-size: 28px;
          font-style: normal;
          font-weight: 400;

          // line-height: 33px;
          color: #ffffff;

          // text-align: center;
          text-overflow: ellipsis;
          text-transform: none;
          white-space: nowrap;
        }

        // 加载更多
        > span {
          display: inline-block;
          flex-wrap: nowrap;

          // font-size: 16px;
          // color: #bfcfe1;
          // text-align: center;
          font-family: 'Alibaba PuHuiTi';
          font-size: 28px;
          font-style: normal;
          font-weight: 400;
          color: #ffffff;
          text-align: center;
          text-transform: none;
        }
      }
    }
    .no-data {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      color: #ffffff;
    }
  }

  /* 滚动条样式 */
  :deep(.el-scrollbar__bar) {
    width: 2px; /* y轴滚动条宽度 */
    background-color: #02324e;
  }

  /* 滑块样式 */
  :deep(.el-scrollbar__thumb) {
    background-color: #006190;
    opacity: 1;
  }
</style>
