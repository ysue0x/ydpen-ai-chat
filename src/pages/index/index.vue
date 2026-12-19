<template>
  <div class="container">
    <text class="title">AI 对话 测试</text>
    <text class="subtitle">{{ msg }}</text>
    <text class="btn" @click="tap">点我 ++</text>
    <text class="count">count = {{ count }}</text>
  </div>
</template>
<script>
export default {
  name: 'index',
  data() {
    return { msg: 'hello dictpen', count: 0 }
  },
  methods: {
    tap() { this.count = this.count + 1 }
  }
}
</script>
<style lang="less" scoped>
.container {
  width: 100vw;
  height: 100vh;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #1a1b1f;
}
.title { color: #e3e3e3; font-size: 9vh; font-weight: bold; }
.subtitle { color: #8e918f; font-size: 7vh; margin-top: 1vh; }
.btn { color: #00ff88; font-size: 8vh; background-color: #0f2a22; padding: 1.5vh 3vh; border-radius: 1.4vh; margin-top: 2vh; }
.count { color: #c2e7ff; font-size: 7vh; margin-top: 1vh; }
</style>
