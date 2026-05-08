<template>
  <!-- 自动切换表格 -->
  <div class="table-con-container">
    <div class="table-title" ref="tableTitle">
      <span v-show="isShowIndex" w-100>{{ oneColumnName }}</span>
      <span v-for="(item, index) in tableHeader" :key="index" :style="item.width ? { width: item.width } : 'flex:1'">
        {{ item.label }}
      </span>
    </div>

    <div ref="tableBodyRef" class="table-body" :style="`height:${height}`" v-if="tableData.length" @mouseout="scrollResume" @mouseover="scrollPause">
      <div
        class="body-row"
        :class="{ active: state.indexActive === index }"
        v-for="(item, index) in tableData"
        :key="index"
        @click="isActiveRow ? handleClick(item, index) : ''">
        <span class="body-col" v-show="isShowIndex" w-100>{{ index + 1 }}</span>
        <span class="body-col" v-for="(itemCon, indexCon) in tableHeader" :key="indexCon" :style="itemCon.width ? { width: itemCon.width } : 'flex:1'">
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
    <div class="no-data" :style="`height:${height}`" v-else>暂无数据</div>
  </div>
</template>

<script setup>
  import { h, nextTick, onMounted, reactive, ref } from 'vue'
  import { useIntervalFn } from '@vueuse/core'

  import { ElTooltip } from 'element-plus'
  import gsap from 'gsap'
  import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
  gsap.registerPlugin(ScrollToPlugin) // 注册插件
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
      default: '261px'
    },
    isActiveRow: {
      // 是否可以选择
      type: Boolean,
      default: true
    },
    isShowIndex: false,
    oneColumnName: {
      type: String,
      default: '序号'
    },
    marginBottom: {
      type: Number,
      default: 8
    },
    rowHeight: {
      type: Number,
      default: 79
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

  const emits = defineEmits(['handleClickRow'])
  const state = reactive({
    indexActive: -1 // 选中的选项
  })
  const tableTitle = ref(null)

  const handleClick = (item, index) => {
    state.indexActive = index
    emits('handleClickRow', { row: item, index })
  }
  let scrollPause = () => {}
  let scrollResume = () => {}
  const startAutoScroll = () => {
    const { pause, resume } = useIntervalFn(autoScroll, 5000)
    scrollPause = pause
    scrollResume = resume
  }

  const tableBodyRef = ref(null)
  const autoScroll = () => {
    state.indexActive++
    // 判断是否达到最终元素
    if (state.indexActive >= props.tableData.length) {
      state.indexActive = 0
    }
    const scrollTo = state.indexActive * (props.rowHeight + props.marginBottom)
    const el = tableBodyRef.value
    gsap.to(el, {
      duration: 0.6,
      scrollTo: {
        y: scrollTo,
        autoKill: true // 这个选项设置为 true 时，如果用户在滚动动画进行期间手动滚动，动画会自动停止
      }
    })

    handleClick(props.tableData[state.indexActive], state.indexActive)
  }
  onMounted(() => {
    autoScroll()
    startAutoScroll()
  })
  onBeforeUnmount(() => {})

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
    .table-title {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      min-height: v-bind("rowHeight + 'px'");
      padding: 10px 0;
      margin-bottom: v-bind("marginBottom + 'px'");
      font-family: ' Source Han Sans CN';
      font-size: 32px;
      font-weight: bold;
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
      overflow: auto;
      .body-row {
        display: flex;
        justify-content: space-between;
        min-height: v-bind("rowHeight + 'px'");
        margin-bottom: v-bind("marginBottom + 'px'");
        cursor: pointer;
        background: linear-gradient(90deg, rgb(12 36 50 / 47%) 0%, #0469a7 50%, rgb(12 36 50 / 72%) 100%);
        border-radius: 10px;
        box-shadow: 0 3px 6px 1px rgb(0 0 0 / 16%);
        &.active {
          color: #00eeff;
          background: #1186ab;
          border-radius: 10px;
          box-shadow: 0 3px 6px 1px rgb(0 0 0 / 16%);
          > span {
            font-weight: bold;
            color: #00eeff;
          }
        }
        .body-col {
          padding: 16px 2px;
          margin: auto;
          overflow: hidden;
          font-family: 'Source Han Sans CN';
          font-size: 32px;
          color: #ffffff;
          text-align: center;
          text-overflow: ellipsis;
          text-transform: none;
          white-space: nowrap;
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

  /* 修改滚动条样式 */
  ::-webkit-scrollbar {
    width: 7px;
  }
  ::-webkit-scrollbar-track {
    background-color: #002d53;
    border-radius: 5px;
  }
  ::-webkit-scrollbar-thumb {
    background-color: #2a9cfc;
    border-radius: 5px;
  }
</style>
