<template>
  <div class="container">
    <text class="title">HTTP TEST</text>
    <text class="out">{{ result }}</text>
    <text class="btn" @click="testHttp">again</text>
  </div>
</template>
<script>
export default {
  name: 'index',
  data() {
    return { result: 'init...' }
  },
  created() {
    this.testHttp()
  },
  methods: {
    testHttp() {
      this.result = 'calling...'
      const self = this
      setTimeout(function () {
        try {
          const j = $falcon.jsapi
          const h = j && j.http ? j.http : null
          self.result = 'http type: ' + (typeof h)
          if (h && typeof h.request === 'function') {
            h.request({
              url: 'https://api.github.com/zen',
              method: 'GET',
              header: { 'User-Agent': 'ydpen-test' },
              success: function (res) { self.result = 'OK: ' + JSON.stringify(res).slice(0, 260) },
              fail: function (e) { self.result = 'FAIL: ' + JSON.stringify(e).slice(0, 260) },
              complete: function () {}
            })
          } else {
            self.result = 'no http.request. keys=' + Object.keys(h || {}).join(',')
          }
        } catch (e) {
          self.result = 'EX: ' + e
        }
      }, 100)
    }
  }
}
</script>
<style lang="less" scoped>
.container { width: 100vw; height: 100vh; flex-direction: column; background-color: #1a1b1f; padding: 2vh; }
.title { color: #e3e3e3; font-size: 8vh; font-weight: bold; }
.out { color: #c2e7ff; font-size: 4.6vh; margin-top: 1vh; }
.btn { color: #00ff88; font-size: 7vh; }
</style>
