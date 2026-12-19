<template>
  <div class="container">
    <text class="title">关于</text>
    <text class="btn" @click="back">返回</text>
  </div>
</template>
<script>
export default {
  name: 'about',
  data() { return {} },
  methods: { back() { $falcon.navTo('index') } }
}
</script>
<style lang="less" scoped>
.container { width: 100vw; height: 100vh; flex-direction: column; align-items: center; justify-content: center; background-color: #1a1b1f; }
.title { color: #e3e3e3; font-size: 9vh; }
.btn { color: #00ff88; font-size: 8vh; margin-top: 2vh; }
</style>
