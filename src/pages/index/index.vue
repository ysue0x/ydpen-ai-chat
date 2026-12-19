<template>
  <div class="container">
    <text class="title">HTTP PROBE 3</text>
    <text class="out">{{ result }}</text>
    <text class="btn" @click="run">run</text>
  </div>
</template>
<script>
export default {
  name: 'index',
  data() { return { result: 'init...' } },
  created() { this.run() },
  methods: {
    run() {
      const self = this
      const h = $falcon.jsapi.http
      console.warn('[P3] start')
      try {
        const r = h.request({
          url: 'https://api.github.com/zen',
          method: 'GET',
          header: { 'User-Agent': 'ydpen' }
        }, function (res) {
          console.warn('[P3] cb: ' + JSON.stringify(res).slice(0, 500))
          self.result = 'CB: ' + JSON.stringify(res).slice(0, 400)
        })
        console.warn('[P3] returned: ' + JSON.stringify(r))
      } catch (e) {
        self.result = 'EX ' + e
        console.warn('[P3] EX ' + e)
      }
    }
  }
}
</script>
<style lang="less" scoped>
.container { width: 100vw; height: 100vh; flex-direction: column; background-color: #1a1b1f; padding: 2vh; }
.title { color: #e3e3e3; font-size: 8vh; font-weight: bold; }
.out { color: #c2e7ff; font-size: 4.4vh; margin-top: 1vh; }
.btn { color: #00ff88; font-size: 7vh; }
</style>
