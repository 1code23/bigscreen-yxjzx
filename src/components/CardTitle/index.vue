<template>
  <div class="card-title-com">
    <span>
      <slot></slot>
    </span>
  </div>
</template>

<script setup></script>

<style scoped lang="scss">
  .card-title-com {
    font-family: PangMenZhengDao;
    font-weight: 400;
    font-size: 42px;
    color: #ffffff;
    text-align: left;
    font-style: normal;
    text-transform: none;
    padding: 20px 10px 0;
    &::before {
      content: '';
      display: inline-block;
      width: 7px;
      height: 37px;
      background: #44dfff;
      border-radius: 0px 0px 0px 0px;
      // position:absolute;
      // left:0
      margin-right: 10px;
    }
  }
</style>
