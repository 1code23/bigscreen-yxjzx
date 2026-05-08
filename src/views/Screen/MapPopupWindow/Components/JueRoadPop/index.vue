<!--
 * @Author: wmf '2399228184@qq.com'
 * @Date: 2025-07-18 11:02:37
 * @LastEditors: wmf '2399228184@qq.com'
 * @LastEditTime: 2025-07-18 15:00:03
 * @FilePath: \bigscreen-yxjzx\src\views\Screen\MapPopupWindow\Components\JueRoadPop\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!-- 掘路施工悬浮弹窗 -->
<template>
  <div class="jue-road-pop">
    <div class="pop-content">
      <div class="info">
        <div class="info-item">
          <span class="label">事件类型</span>
          <span class="value">{{ data?.eventTypeName || '--' }}</span>
        </div>
        <div class="info-item">
          <span class="label">事件发现时间</span>
          <span class="value">{{ data?.collectTime ? moment(data.collectTime).format('YYYY年MM月DD日HH点mm分') : '--' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'JueRoadPop'
  }
</script>

<script setup>
  import moment from 'moment'
  const props = defineProps({
    data: {
      type: Object,
      default: () => ({})
    }
  })
  const data = props.data
</script>

<style scoped lang="scss">
  .jue-road-pop {
    width: 300px;
    background: rgba(0, 0, 0, 0.8);
    border: 1px solid #2ddbff;
    border-radius: 8px;
    color: #ffffff;
    padding: 15px;
    
    .pop-content {
      .title {
        font-size: 16px;
        font-weight: bold;
        color: #2ddbff;
        margin-bottom: 10px;
        text-align: center;
      }
      
      .info {
        .info-item {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          margin-bottom: 5px;
          font-size: 14px;
          
          .label {
            color: #cccccc;
            min-width: 70px;
            margin-right: 10px;
          }
          
          .value {
            color: #ffffff;
          }
        }
      }
    }
  }
</style> 